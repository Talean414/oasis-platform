export type OrderStatus =
  | 'PENDING'
  | 'APPROVED'
  | 'REJECTED'
  | 'CANCELLED'
  | 'ON_HOLD'
  | 'COMPLETED';

export type OrderType = 'WHOLESALE' | 'RETAIL';

export interface OrderItem {
  id: string;
  productId: string;
  productSku: string;
  productName: string;
  quantity: number;
  wholesalePrice: number;
  retailPrice?: number;
  selectedPrice: number;
  total: number;
}

export interface Order {
  id: string;
  branchId: string;
  employeeId: string;
  orderType: OrderType;
  status: OrderStatus;
  subtotal: number;
  total: number;
  notes?: string;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
  // Cash taken so far and what is still owed, from the order service. Decimal
  // strings, e.g. "1200.00".
  amountPaid?: string;
  balanceDue?: string;
  // VAT contained in the VAT-inclusive total. Decimal string.
  vatAmount?: string;
  // Set on zero-value replacement orders created by the exchange flow
  // (Step 8, D11). Print is suppressed for those — no receipt for a
  // zero-value exchange.
  exchangeOfOrderId?: string | null;
}

export interface KioskEmployee {
  employeeId: string;
  employeeName: string;
  branchId: string;
  kioskMode: 'NORMAL' | 'KIOSK';
  exitAttempts: number;
  lastSeen?: string;
}
