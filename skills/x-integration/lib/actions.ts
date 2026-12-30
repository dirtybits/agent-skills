import type { Locator, Page, Response } from 'playwright';
import { signedInAccount } from './browser.js';
import { config } from './config.js';

type Publication = { name: 'post'; text: string }
  | { name: 'reply' | 'quote'; id: string; text: string };
type Action = Publication | { name: 'like' | 'retweet'; id: string };
export type ActionName = Action['name'];

function statusId(input: unknown): string | undefined {
  if (typeof input !== 'string') return;
  const value = input.trim();
  if (/^\d+$/.test(value)) return value;
  if (!URL.canParse(value)) return;
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password || url.port ||
      !/^(?:(?:www|mobile)\.)?(?:x|twitter)\.com$/.test(url.hostname)) return;
  return url.pathname.match(/^\/(?:\w+|i\/web)\/status\/(\d+)\/?$/)?.[1];
}

function requireStatusId(value: unknown): string {
  const id = statusId(value);
  if (!id) throw new Error('Provide a numeric post ID or an HTTPS link to an X or Twitter post.');
  return id;
}

export function parseAction(name: ActionName, input: Record<string, unknown>): Action {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Expected one JSON object.');
  if (name === 'like' || name === 'retweet') return { name, id: requireStatusId(input.tweetUrl) };
  // Older examples used content for quotes. Do not guess between two different drafts.
  if (name === 'quote' && input.comment !== undefined && input.content !== undefined &&
      input.comment !== input.content) throw new Error('Conflicting quote text.');
  const text = name === 'quote' ? input.comment ?? input.content : input.content;
  if (typeof text !== 'string' || !text.trim() || text.length > config.maxLength) {
    throw new Error('Provide nonempty text up to ' + config.maxLength + ' characters.');
  }
  return name === 'post' ? { name, text } : { name, id: requireStatusId(input.tweetUrl), text };
}

async function findPost(page: Page, id: string) {
  if (statusId(page.url()) !== id) throw new Error('X redirected to a different post.');

  // A thread can start with the parent. Match the timestamp permalink, never text or position.
  const link = page.locator('a[href$="/status/' + id + '"]:has(time):not([role="link"] *)');
  const post = page.locator('article[data-testid="tweet"]').filter({ has: link });
  await post.waitFor({ state: 'visible' });
  // Strict locators reject multiple candidates or a second permalink inside a quoted post.
  const href = await post.locator('a[href*="/status/"]:has(time)').getAttribute('href');
  if (!href || statusId(new URL(href, page.url()).href) !== id) {
    throw new Error('Could not verify the requested post.');
  }
  return post;
}

function isCreateResponse(response: Response): boolean {
  const url = new URL(response.url());
  return response.request().method() === 'POST' && url.origin === 'https://x.com' &&
    url.pathname.endsWith('/CreateTweet');
}

// Observe the browser's own submission. A click or a successful HTTP status alone is insufficient.
async function confirmedPostId(response: Response, action: Publication): Promise<string | undefined> {
  if (!response.ok()) return;
  const request = response.request().postDataJSON()?.variables;
  if (request?.tweet_text !== action.text) return;
  const body = await response.json();
  const result = body?.data?.create_tweet?.tweet_results?.result;
  if (body?.errors?.length || typeof result?.rest_id !== 'string' || !/^\d+$/.test(result.rest_id)) return;
  const parent = result.legacy?.in_reply_to_status_id_str;
  const quoted = result.legacy?.quoted_status_id_str;
  if (action.name === 'reply' && parent !== action.id) return;
  if (action.name === 'quote' && quoted !== action.id) return;
  if (action.name === 'post' && (parent || quoted)) return;
  if (action.name !== 'post' && result.rest_id === action.id) return;
  return result.rest_id;
}

async function publish(page: Page, composer: Page | Locator, action: Publication) {
  await composer.locator('[data-testid="tweetTextarea_0"]:visible').fill(action.text);
  const selector = action.name === 'post' ? 'tweetButtonInline' : 'tweetButton';
  const submit = composer.locator('[data-testid="' + selector + '"]:visible');
  // Allow the editor to enable the button after it processes the new text.
  await submit.click({ trial: true });

  const receipt = page.waitForResponse(isCreateResponse, { timeout: config.confirmation }).catch(() => null);
  try {
    await submit.click();
    const response = await receipt;
    const id = response && await confirmedPostId(response, action);
    if (id) return { success: true, message: 'X confirmed the post.', url: 'https://x.com/i/status/' + id };
  } catch {
    // The click may have reached X even if the page or response disappeared.
  }
  return { success: false, message: 'Publication unconfirmed. Check the account before retrying.' };
}

async function engage(page: Page, post: Locator, name: 'like' | 'retweet') {
  const active = post.locator('[data-testid="un' + name + '"]');
  if (await active.isVisible()) return { success: true, message: 'Already active: ' + name };
  await post.locator('[data-testid="' + name + '"]').click();
  if (name === 'retweet') await page.locator('[data-testid="retweetConfirm"]').click();
  await active.waitFor({ state: 'visible' });
  return { success: true, message: 'Confirmed: ' + name };
}

export async function performAction(page: Page, account: string, action: Action) {
  const path = action.name === 'post' ? 'home' : 'i/status/' + action.id;
  await page.goto('https://x.com/' + path, { waitUntil: 'domcontentloaded' });
  if (await signedInAccount(page) !== account) throw new Error('The signed-in account changed. Check the profile.');
  if (action.name === 'post') return publish(page, page, action);

  const post = await findPost(page, action.id);
  if (!('text' in action)) return engage(page, post, action.name);

  if (action.name === 'quote') {
    await post.locator('[data-testid="retweet"]').click();
    await page.getByRole('menuitem', { name: /^Quote$/i }).click();
  } else {
    await post.locator('[data-testid="reply"]').click();
  }
  return publish(page, page.locator('[role="dialog"][aria-modal="true"]'), action);
}
