import { ConflictException } from '@nestjs/common';

/** An unsigned failure is not evidence that the prompt cannot still settle. */
export function assertNoUnresolvedMpesaAttempt(status: string | null) {
  if (status !== null && status !== 'SUCCESS') {
    throw new ConflictException('An M-Pesa attempt requires reconciliation before another payment, discount or order change.');
  }
}
