#!/usr/bin/env npx tsx
import { mkdir, writeFile } from 'node:fs/promises';
import { createInterface } from 'node:readline/promises';
import { openProfile, signedInAccount } from '../lib/browser.js';
import { profilePaths } from '../lib/config.js';

async function setup() {
  const { browserDataDir, authPath } = profilePaths();
  await mkdir(browserDataDir, { recursive: true, mode: 0o700 });
  const context = await openProfile();
  try {
    const page = await context.newPage();
    await page.goto('https://x.com/login', { waitUntil: 'domcontentloaded' });
    const terminal = createInterface({ input: process.stdin, output: process.stdout });
    try {
      await terminal.question('Sign in to the intended account in Chrome. Press Enter when the home feed appears. ');
      await page.goto('https://x.com/home', { waitUntil: 'domcontentloaded' });
      const account = await signedInAccount(page);
      const answer = await terminal.question('Use @' + account + ' for this profile? [y/N] ');
      if (answer.trim().toLowerCase() !== 'y') throw new Error('Setup canceled.');
      const marker = { authenticated: true, account, timestamp: new Date().toISOString() };
      await writeFile(authPath, JSON.stringify(marker), { mode: 0o600 });
      console.log('Verified @' + account + ' for ' + browserDataDir);
    } finally {
      terminal.close();
    }
  } finally {
    await context.close();
  }
}

setup().catch(error => {
  console.error('Setup failed:', error.message);
  process.exitCode = 1;
});
