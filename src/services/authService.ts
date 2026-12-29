import type { LoginResult } from "../types/auth";

const DEMO_USERNAME = 'student';
const DEMO_PASSWORD = 'ponda123';
const TOKEN_LIFETIME_MS = 10 * 60 * 1000;

export async function login(username: string, password: string): Promise<LoginResult>
{
  await new Promise((resolve) => setTimeout(resolve, 600));
  if (username !== DEMO_USERNAME || password !== DEMO_PASSWORD)
  {
    throw new Error('Incorrect username or password');
  }
  return {
    token: `fake-token-${Date.now()}`,
    expiresAt: Date.now() + TOKEN_LIFETIME_MS,
    user: {username}
  };
}
