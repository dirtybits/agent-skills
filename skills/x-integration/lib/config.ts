import path from 'node:path';

export const config = {
  chromePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  navigation: 30_000,
  elementWait: 10_000,
  confirmation: 15_000,
  maxLength: 280,
};

export function profilePaths() {
  const root = process.env.NANOCLAW_ROOT;
  if (!root || !path.isAbsolute(root)) {
    throw new Error('Set NANOCLAW_ROOT to a private absolute path for the approved account.');
  }
  return {
    browserDataDir: path.join(root, 'data', 'x-browser-profile'),
    authPath: path.join(root, 'data', 'x-auth.json'),
  };
}
