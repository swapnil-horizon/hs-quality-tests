import dotenv from 'dotenv';

dotenv.config();

export function getEnv(key: string, fallback?: string): string {
  const value = process.env[key];

  if (value && value.trim().length > 0) {
    return value;
  }

  if (fallback !== undefined) {
    return fallback;
  }

  throw new Error(`Missing required environment variable: ${key}`);
}
