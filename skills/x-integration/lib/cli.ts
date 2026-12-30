import { readFile } from 'node:fs/promises';
import { openProfile } from './browser.js';
import { parseAction, performAction, type ActionName } from './actions.js';
import { profilePaths } from './config.js';

export async function run(name: ActionName) {
  let result;
  try {
    let raw = '';
    for await (const chunk of process.stdin.setEncoding('utf8')) raw += chunk;
    const action = parseAction(name, JSON.parse(raw));
    const marker = await readFile(profilePaths().authPath, 'utf8').then(JSON.parse).catch(() => null);
    if (marker?.authenticated !== true || typeof marker.account !== 'string' || !marker.account) {
      throw new Error('Run scripts/setup.ts to verify the account for this profile.');
    }
    const context = await openProfile();
    try {
      const page = await context.newPage();
      result = await performAction(page, marker.account, action);
    } finally {
      // A shutdown error must not turn a confirmed publication into a retry.
      await context.close().catch(() => console.error('Check that Chrome closed before using this profile again.'));
    }
  } catch (error) {
    result = { success: false, message: error instanceof Error ? error.message : 'Action failed.' };
  }
  console.log(JSON.stringify(result));
  if (!result.success) process.exitCode = 1;
}
