export type CategorySlug =
  | 'ao-dai-nu'
  | 'ao-dai-nam'
  | 'ao-dai-gia-dinh'
  | 'ao-dai-cach-tan'
  | 'ao-dai-tre-em';

export type ProductStatus = 'active' | 'out_of_stock' | 'limited' | 'draft';

export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  category: CategorySlug;
  categoryName: string;
  originalPrice: number;
  salePrice: number;
  discountPercent: number;
  description: string;
  material: string;
  colors: string[];
  sizes: string[];
  stock: number;
  rating: number;
  reviewCount: number;
  status: ProductStatus;
  images: string[];
  featured?: boolean;
  bestseller?: boolean;
  isNew?: boolean;
  isLimited?: boolean;
  createdAt: string;
}

export interface Category {
  id: string;
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
  productCount?: number;
}

export interface CartItem {
  productId: string;
  sku: string;
  name: string;
  image: string;
  color: string;
  size: string;
  price: number;
  originalPrice: number;
  quantity: number;
  stock: number;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'shipping'
  | 'delivered'
  | 'cancelled';

export interface OrderItem {
  productId: string;
  sku: string;
  name: string;
  image: string;
  color: string;
  size: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  orderCode: string;
  userId?: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  province: string;
  district: string;
  ward: string;
  note?: string;
  paymentMethod: 'COD' | 'BANK_TRANSFER';
  items: OrderItem[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  shippingFee: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
}

export interface Coupon {
  id: string;
  code: string;
  discountPercent: number;
  maxDiscount: number;
  minOrder: number;
  active: boolean;
  description: string;
}

export interface Review {
  id: string;
  productId: string;
  productName: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
  approved: boolean;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  ctaText: string;
  ctaLink: string;
  active: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  role: 'customer' | 'admin';
  wishlist: string[];
  createdAt: string;
}
