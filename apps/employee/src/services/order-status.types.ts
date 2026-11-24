export interface OrderStatusPayload {
  orderId: string;
  employeeId: string;
  status: 'APPROVED' | 'COMPLETED' | 'REJECTED' | 'CANCELLED' | 'ON_HOLD';
  reason?: string;
  total?: number;
}
