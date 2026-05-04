export enum Category {
  PHONES = 'هواتف',
  TABLETS = 'تابلت',
  ACCESSORIES = 'إكسسوارات',
  HEADPHONES = 'سماعات',
  SCREENS = 'شاشات',
  LAPTOPS = 'لابتوب',
}

export interface ProductVariant {
  id: string;
  storage?: string;
  colorName: string;
  colorHex: string;
  priceMRU: number;
  stock: number;
}

export interface Product {
  id: string;
  nameAr: string;
  nameFr: string;
  brand: string;
  category: Category;
  description: string;
  image: string;
  rating: number;
  reviewCount: number;
  featured?: boolean;
  flashDeal?: boolean;
  flashDealEnd?: Date;
  variants: ProductVariant[];
  specs: Record<string, string>;
  installmentAvailable: boolean;
}

export type OrderStatus = 'جديد' | 'مؤكد' | 'قيد التوصيل' | 'مُسلَّم' | 'مُرجَّع';

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  items: { productId: string; variantId: string; quantity: number }[];
  totalMRU: number;
  status: OrderStatus;
  createdAt: Date;
  paymentMethod: 'Bankily' | 'Masrivi' | 'Cash';
}
