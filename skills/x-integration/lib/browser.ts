import { chromium, type Page } from 'playwright';
import { config, profilePaths } from './config.js';

// Let Chrome enforce exclusive access. Removing a lock could corrupt an active profile.
export async function openProfile() {
  const context = await chromium.launchPersistentContext(profilePaths().browserDataDir, {
    executablePath: config.chromePath,
    headless: false,
    chromiumSandbox: true,
    viewport: { width: 1280, height: 800 },
  });
  context.setDefaultTimeout(config.elementWait);
  context.setDefaultNavigationTimeout(config.navigation);
  return context;
}

export async function signedInAccount(page: Page): Promise<string> {
  const profile = page.locator('a[data-testid="AppTabBar_Profile_Link"]');
  await profile.waitFor({ state: 'visible' });
  const href = await profile.getAttribute('href');
  const handle = href?.match(/^\/(\w+)\/?$/)?.[1];
  if (!handle || new URL(page.url()).origin !== 'https://x.com') {
    throw new Error('Could not verify the signed-in X account.');
  }
  return handle.toLowerCase();
}
