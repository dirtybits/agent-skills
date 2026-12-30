import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { after, before, test, type TestContext } from 'node:test';
import { chromium, type Browser } from 'playwright';
import { parseAction, performAction } from '../lib/actions.js';
import { config } from '../lib/config.js';

let browser: Browser;
before(async () => {
  browser = await chromium.launch();
  config.confirmation = 1_000;
});
after(async () => browser?.close());

const target = 'https://x.com/guest/status/200';
const input = { tweetUrl: target, content: 'Test message' };

function article(id: string) {
  return `<article data-testid="tweet" id="p${id}">
    <a href="/guest/status/${id}"><time>Today</time></a>
    <a href="/guest/status/200">A link in the post body</a>
    <button data-testid="reply">Reply</button>
    <button data-testid="like">Like</button>
    <button data-testid="retweet">Repost</button>
  </article>`;
}

type Options = {
  thread?: string;
  receipt?: 'ok' | 'error' | 'absent' | 'wrong-target' | 'wrong-text' | 'no-id' | 'http-error';
};

async function fixture(t: TestContext, options: Options = {}) {
  const page = await browser.newPage({ serviceWorkers: 'block' });
  t.after(() => page.close());
  page.setDefaultTimeout(1_500);
  const submissions: string[] = [];
  const thread = options.thread ?? article('100') + article('200');
  const html = `<!doctype html>
    <a data-testid="AppTabBar_Profile_Link" href="/owner">My account</a>
    <textarea data-testid="tweetTextarea_0"></textarea>
    <button data-testid="tweetButtonInline">Post</button>
    ${thread}
    <div id="menu" hidden>
      <button role="menuitem">Quote</button>
      <button data-testid="retweetConfirm">Confirm repost</button>
    </div>
    <div role="dialog" aria-modal="true" hidden>
      <textarea data-testid="tweetTextarea_0"></textarea>
      <button data-testid="tweetButton">Send</button>
    </div>
    <script>
      let selected;
      let kind = 'post';
      const dialog = document.querySelector('[role=dialog]');
      document.addEventListener('click', event => {
        const button = event.target;
        if (button.closest('article')) selected = button.closest('article');
        if (selected) document.body.dataset.target = selected.id;
        switch (button.dataset.testid) {
          case 'like': button.dataset.testid = 'unlike'; break;
          case 'retweet': document.querySelector('#menu').hidden = false; break;
          case 'retweetConfirm':
            selected.querySelector('[data-testid=retweet]').dataset.testid = 'unretweet'; break;
          case 'reply': kind = 'reply'; dialog.hidden = false; break;
          case 'tweetButtonInline':
          case 'tweetButton':
            const text = button.parentElement.querySelector('textarea').value;
            fetch('/i/api/graphql/fixture/CreateTweet', {
              method: 'POST', headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ kind, target: selected?.id.slice(1),
                variables: { tweet_text: ${options.receipt === 'wrong-text' ? "'Different text'" : 'text'} } })
            });
            break;
        }
        if (button.getAttribute('role') === 'menuitem') { kind = 'quote'; dialog.hidden = false; }
      });
    </script>`;

  // Intercept every request. No real profile, credentials, external site or API is used.
  await page.context().route('**/*', async route => {
    const request = route.request();
    if (request.resourceType() === 'document') {
      return route.fulfill({ contentType: 'text/html', body: html });
    }
    if (!request.url().endsWith('/CreateTweet')) return route.abort();
    const { kind, target, variables } = request.postDataJSON();
    submissions.push(variables.tweet_text);
    if (options.receipt === 'absent') return route.abort();
    const id = options.receipt === 'wrong-target' ? '100' : target;
    const result = {
      rest_id: options.receipt === 'no-id' ? undefined : '300',
      legacy: {
        in_reply_to_status_id_str: kind === 'reply' ? id : undefined,
        quoted_status_id_str: kind === 'quote' ? id : undefined,
      },
    };
    return route.fulfill({
      status: options.receipt === 'http-error' ? 500 : 200,
      json: {
        errors: options.receipt === 'error' ? [{ message: 'Rejected' }] : undefined,
        data: { create_tweet: { tweet_results: { result } } },
      },
    });
  });
  return { page, submissions };
}

test('validate links and drafts before opening a profile', () => {
  for (const tweetUrl of ['200', target, 'https://twitter.com/guest/status/200?s=20']) {
    assert.deepEqual(parseAction('like', { tweetUrl }), { name: 'like', id: '200' });
  }
  for (const tweetUrl of ['https://example.com/x.com/guest/status/200', target + 'x', 'file:///tmp', '', 200]) {
    assert.throws(() => parseAction('reply', { ...input, tweetUrl }));
  }
  for (const content of ['  ', 42, 'a'.repeat(281)]) assert.throws(() => parseAction('post', { content }));
  assert.throws(() => parseAction('quote', { ...input, comment: 'Different draft' }));
  assert.deepEqual(parseAction('quote', input), parseAction('quote', { tweetUrl: target, comment: input.content }));
});

test('the CLI reports one failure and exits before launching Chrome without a profile', () => {
  const result = spawnSync(process.execPath, ['--import', 'tsx', 'scripts/post.ts'], {
    input: JSON.stringify({ content: 'Do not send' }),
    env: { ...process.env, NANOCLAW_ROOT: '' },
    encoding: 'utf8',
  });
  assert.equal(result.status, 1);
  const failure = JSON.parse(result.stdout);
  assert.equal(failure.success, false);
  assert.match(failure.message, /NANOCLAW_ROOT/);
});

for (const name of ['post', 'reply', 'quote', 'like', 'retweet'] as const) {
  test(name + ' acts on the intended post and confirms the result', async t => {
    const { page, submissions } = await fixture(t);
    const result = await performAction(page, 'owner', parseAction(name, input));
    assert.equal(result.success, true, result.message);
    if (name !== 'post') assert.equal(await page.locator('body').getAttribute('data-target'), 'p200');
    if (name === 'like' || name === 'retweet') {
      assert.deepEqual(submissions, []);
      assert.equal(await page.locator('#p200 [data-testid="un' + name + '"]').count(), 1);
    } else {
      assert.deepEqual(submissions, [input.content]);
      assert.equal('url' in result && result.url, 'https://x.com/i/status/300');
    }
  });
}

for (const [reason, thread] of [
  ['missing', article('100')],
  ['duplicate', article('200') + article('200')],
  ['quoted', article('100').replace('</article>', '<a href="/guest/status/200"><time>Quote</time></a></article>')],
  ['embedded', '<article data-testid="tweet"><div role="link"><a href="/guest/status/200"><time>Quote</time></a></div><button data-testid="reply">Reply</button></article>'],
]) {
  test('stop before clicking when the target is ' + reason, async t => {
    const { page, submissions } = await fixture(t, { thread });
    await assert.rejects(performAction(page, 'owner', parseAction('reply', input)));
    assert.equal(await page.locator('body').getAttribute('data-target'), null);
    assert.deepEqual(submissions, []);
  });
}

test('stop before acting on another account', async t => {
  const { page, submissions } = await fixture(t);
  await assert.rejects(performAction(page, 'another', parseAction('post', input)), /account changed/);
  assert.deepEqual(submissions, []);
});

for (const name of ['like', 'retweet'] as const) {
  test('leave an existing ' + name + ' active without clicking', async t => {
    const thread = article('200').replace('data-testid="' + name + '"', 'data-testid="un' + name + '"');
    const { page } = await fixture(t, { thread });
    const result = await performAction(page, 'owner', parseAction(name, input));
    assert.equal(result.success, true);
    assert.equal(await page.locator('body').getAttribute('data-target'), null);
  });
}

for (const receipt of ['absent', 'error', 'http-error', 'wrong-target', 'wrong-text', 'no-id'] as const) {
  test('a click with receipt ' + receipt + ' does not confirm publication or trigger a retry', async t => {
    const { page, submissions } = await fixture(t, { receipt });
    const result = await performAction(page, 'owner', parseAction('reply', input));
    assert.equal(result.success, false);
    assert.match(result.message, /unconfirmed/);
    assert.equal(submissions.length, 1);
  });
}
