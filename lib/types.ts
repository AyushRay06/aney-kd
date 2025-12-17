export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  retailers: Retailer[];
  specifications?: { [key: string]: string };
  rating: number;
  reviewCount: number;
  madeInIndia?: boolean;
  priceHistory: PricePoint[];
}

export interface Retailer {
  name: string;
  price: number;
  originalPrice?: number;
  url: string;
  rating: number;
  inStock: boolean;
  deliveryInfo: string;
  emiAvailable?: boolean;
  cashback?: string;
  bankOffers?: string[];
  festiveOffer?: string;
}

export interface PricePoint {
  date: string;
  price: number;
}

export interface SearchFilters {
  category?: string;
  priceRange?: [number, number];
  rating?: number;
  availability?: "all" | "in-stock" | "out-of-stock";
}

export type Category =
  | "Electronics"
  | "Fashion"
  | "Home & Kitchen"
  | "Personal Care"
  | "Books"
  | "Sports & Fitness"
  | "Mobile Accessories";

export type Language = "en" | "hi";
