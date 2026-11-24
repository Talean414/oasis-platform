import { ProductResult, ProductVariant } from '../services/employee.service';

export type Mode = 'WHOLESALE' | 'RETAIL';

export interface CartItem {
  id: string;
  product: ProductResult;
  variant: ProductVariant; // the specific size
  wholesalePrice: number;
  retailPrice: number | null;
  selectedPrice: number;
  // Why the charged price differs from the listed price (RETAIL negotiation,
  // D1). Sent to the server as items[].overrideReason and stored on the line.
  overrideReason?: string | null;
  quantity: number;
  total: number;
}
