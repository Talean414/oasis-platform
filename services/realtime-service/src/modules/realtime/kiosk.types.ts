export type KioskMode = 'NORMAL' | 'KIOSK';

export interface KioskSetPayload {
  employeeId: string;
  branchId: string;
  mode: KioskMode;
  setBy: string;       // adminUserId who triggered the change
  timestamp: string;
}

export interface KioskExitAttemptPayload {
  employeeId: string;
  branchId: string;
  attemptCount: number;
  timestamp: string;
}
