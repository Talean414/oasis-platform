import { UnauthorizedException } from '@nestjs/common';
import { TokenService } from './token.service';

// Messages a staff member sees when a refresh token is rejected.
describe('TokenService.verifyRefreshToken — messages', () => {
  const build = (verifyError: unknown) => {
    const jwt = { verifyAsync: jest.fn().mockRejectedValue(verifyError) };
    const config = { get: jest.fn().mockReturnValue('public-key') };
    return new TokenService(jwt as any, config as any);
  };

  it('says the login has expired when the token is past its lifetime', async () => {
    const svc = build(Object.assign(new Error('jwt expired'), { name: 'TokenExpiredError' }));
    await expect(svc.verifyRefreshToken('t')).rejects.toThrow(
      'Your login has expired. Please log in again.',
    );
  });

  it('says the token is invalid when the signature or format is wrong', async () => {
    const svc = build(new Error('invalid signature'));
    await expect(svc.verifyRefreshToken('t')).rejects.toBeInstanceOf(UnauthorizedException);
    await expect(svc.verifyRefreshToken('t')).rejects.toThrow(
      'Refresh token is invalid. Please log in again.',
    );
  });
});
