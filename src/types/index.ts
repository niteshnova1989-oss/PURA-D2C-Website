// ─── Product Types ────────────────────────────────────────────────────────────

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  comparePrice?: number | null;
  images: string[];
  category: string;
  skinTypes: string[];
  concerns: string[];
  ingredients: string[];
  howToUse?: string | null;
  volume?: string | null;
  stock: number;
  isActive: boolean;
  isFeatured: boolean;
  rating: number;
  reviewCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export type ProductCategory = "cleanser" | "toner" | "serum" | "moisturizer" | "mask" | "oil" | "spf";
export type SkinType = "oily" | "dry" | "combination" | "sensitive" | "normal";
export type Concern = "acne" | "aging" | "hyperpigmentation" | "dryness" | "sensitivity" | "brightening" | "pores";

// ─── Cart Types ───────────────────────────────────────────────────────────────

export interface CartItem {
  id: string;
  productId: string;
  quantity: number;
  product: Product;
}

export interface Cart {
  items: CartItem[];
  total: number;
  subtotal: number;
  itemCount: number;
}

// ─── Order Types ──────────────────────────────────────────────────────────────

export type OrderStatus = "PENDING" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED";

export interface OrderItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image?: string | null;
}

export interface ShippingAddress {
  name: string;
  email: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
}

export interface Order {
  id: string;
  userId: string;
  status: OrderStatus;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  paymentMethod: string;
  paymentStatus: string;
  shippingAddress: ShippingAddress;
  orderItems: OrderItem[];
  createdAt: Date;
  updatedAt: Date;
}

// ─── Quiz Types ───────────────────────────────────────────────────────────────

export interface QuizAnswer {
  question: string;
  answer: string;
}

export interface QuizResult {
  skinType: string;
  concerns: string[];
  recommendations: string[];
  aiSummary: string;
}

// ─── User Types ───────────────────────────────────────────────────────────────

export interface UserProfile {
  id: string;
  name?: string | null;
  email: string;
  image?: string | null;
  createdAt: Date;
}

// ─── API Response Types ───────────────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// ─── Filter/Sort Types ────────────────────────────────────────────────────────

export interface ProductFilters {
  category?: string;
  skinType?: string;
  concern?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
}

export type SortOption = "price-asc" | "price-desc" | "rating" | "newest";
