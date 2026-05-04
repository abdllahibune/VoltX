import { create } from 'zustand';
import { Product, Category } from '../types';

interface AppState {
  currentPage: 'home' | 'products' | 'compare' | 'favorites' | 'profile' | 'admin' | 'product-detail';
  selectedProductId: string | null;
  cart: { productId: string; variantId: string; quantity: number }[];
  wishlist: string[];
  searchQuery: string;
  minPrice: number;
  maxPrice: number;
  setSearchQuery: (query: string) => void;
  setMinPrice: (price: number) => void;
  setMaxPrice: (price: number) => void;
  setPage: (page: AppState['currentPage'], productId?: string) => void;
  addToCart: (productId: string, variantId: string) => void;
  toggleWishlist: (productId: string) => void;
}

export const useStore = create<AppState>((set) => ({
  currentPage: 'home',
  selectedProductId: null,
  cart: [],
  wishlist: [],
  searchQuery: '',
  minPrice: 0,
  maxPrice: 20000,
  setSearchQuery: (query) => set({ searchQuery: query }),
  setMinPrice: (price) => set({ minPrice: price }),
  setMaxPrice: (price) => set({ maxPrice: price }),
  setPage: (page, productId) => set({ currentPage: page, selectedProductId: productId || null }),
  addToCart: (productId, variantId) => set((state) => ({
    cart: [...state.cart, { productId, variantId, quantity: 1 }]
  })),
  toggleWishlist: (productId) => set((state) => ({
    wishlist: state.wishlist.includes(productId)
      ? state.wishlist.filter(id => id !== productId)
      : [...state.wishlist, productId]
  })),
}));

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    nameAr: 'أيفون 15 برو ماكس',
    nameFr: 'iPhone 15 Pro Max',
    brand: 'Apple',
    category: Category.PHONES,
    description: 'الأيفون الأقوى على الإطلاق مع إطار من التيتانيوم.',
    image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=800&auto=format&fit=crop',
    rating: 4.8,
    reviewCount: 124,
    featured: true,
    flashDeal: true,
    flashDealEnd: new Date(Date.now() + 1000 * 60 * 60 * 3), // 3 hours from now
    installmentAvailable: true,
    variants: [
      { id: 'v1', storage: '256GB', colorName: 'Natural Titanium', colorHex: '#BEBCB4', priceMRU: 12500, stock: 3 },
      { id: 'v2', storage: '512GB', colorName: 'Blue Titanium', colorHex: '#424855', priceMRU: 14500, stock: 10 },
    ],
    specs: {
      'المعالج': 'A17 Pro chip',
      'الكاميرا': '48MP Main | 12MP Ultra Wide | 12MP Telephoto',
      'الشاشة': '6.7-inch Super Retina XDR',
    }
  },
  {
    id: 'p2',
    nameAr: 'سامسونج S24 ألترا',
    nameFr: 'Samsung Galaxy S24 Ultra',
    brand: 'Samsung',
    category: Category.PHONES,
    description: 'الذكاء الاصطناعي في متناول يدك مع Galaxy AI.',
    image: 'https://images.unsplash.com/photo-1706505001250-716492efb113?q=80&w=800&auto=format&fit=crop',
    rating: 4.7,
    reviewCount: 89,
    featured: true,
    installmentAvailable: true,
    variants: [
      { id: 'v3', storage: '256GB', colorName: 'Titanium Black', colorHex: '#2E2F33', priceMRU: 11000, stock: 15 },
    ],
    specs: {
      'المعالج': 'Snapdragon 8 Gen 3',
      'الكاميرا': '200MP Main',
      'الشاشة': '6.8-inch Dynamic AMOLED 2X',
    }
  },
  {
    id: 'p3',
    nameAr: 'سماعات سوني WH-1000XM5',
    nameFr: 'Sony WH-1000XM5 Headphones',
    brand: 'Sony',
    category: Category.HEADPHONES,
    description: 'أفضل عزل للضجيج في العالم.',
    image: 'https://images.unsplash.com/photo-1670057037133-c286e9690f05?q=80&w=800&auto=format&fit=crop',
    rating: 4.9,
    reviewCount: 210,
    featured: false,
    installmentAvailable: false,
    variants: [
      { id: 'v4', colorName: 'Black', colorHex: '#000000', priceMRU: 3500, stock: 8 },
    ],
    specs: {
      'البطارية': 'حتى 30 ساعة',
      'الاتصال': 'Bluetooth 5.2',
    }
  },
   {
    id: 'p4',
    nameAr: 'أيباد برو 12.9 إنش',
    nameFr: 'iPad Pro 12.9-inch (M2)',
    brand: 'Apple',
    category: Category.TABLETS,
    description: 'قوة M2 في تصميم نحيف.',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800&auto=format&fit=crop',
    rating: 4.8,
    reviewCount: 56,
    featured: false,
    installmentAvailable: true,
    variants: [
      { id: 'v5', storage: '128GB', colorName: 'Space Gray', colorHex: '#525459', priceMRU: 9800, stock: 4 },
    ],
    specs: {
      'المعالج': 'Apple M2 chip',
      'الشاشة': 'Liquid Retina XDR',
    }
  },
];
