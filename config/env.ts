import path from 'node:path';
import dotenv from 'dotenv';

const root = path.resolve(__dirname, '..');

// .env first (shell variables win over it), then .env.<TEST_ENV> on top, which overrides both .env and the shell.
// Both files are optional.
dotenv.config({ path: path.join(root, '.env'), quiet: true });
if (process.env.TEST_ENV) {
  dotenv.config({ path: path.join(root, `.env.${process.env.TEST_ENV}`), override: true, quiet: true });
}

function required(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable ${name}. Add it to .env (see .env.example).`);
  }
  return value;
}

export const env = {
  baseUrl: required('BASE_URL').replace(/\/+$/, ''),
} as const;
