export interface LoginResponse {
  accessToken: string;
  refreshToken: string;

  sessionId: string;

  user: {
    id: string;
    email: string;
  };
}
