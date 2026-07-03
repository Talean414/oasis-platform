import { ProductResult, ProductVariant } from '../services/employee.service';

export type Mode = 'WHOLESALE' | 'RETAIL';

export interface CartItem {
  id: string;
  product: ProductResult;
  variant: ProductVariant; // the specific size
  wholesalePrice: number;
  retailPrice: number | null;
  selectedPrice: number;
  quantity: number;
  total: number;
}
