export interface AuthUser
{
  username: string;
}

export interface LoginResult
{
  token: string;
  expiresAt: number;
  user: AuthUser;
}
