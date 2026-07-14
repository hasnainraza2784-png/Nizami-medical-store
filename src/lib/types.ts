export type ProductForm = "Majoon" | "Sharbat" | "Hab" | "Khamira" | "Jawarish" | "Safoof" | "Arq" | "Roghan" | "Itrifal" | "Lauq" | "Kushta";
export type CollectionSlug = "digestive-wellness" | "respiratory-relief" | "vitality-vigor" | "womens-health" | "joint-muscle" | "liver-detox";

export interface Ingredient {
  name: string;
  arabic: string;
  purpose: string;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  title: string;
  content: string;
  verified: boolean;
  helpful: number;
  mizaj?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  unaniName: string;
  collection: CollectionSlug;
  collectionLabel: string;
  form: ProductForm;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount: number;
  shortDescription: string;
  description: string;
  benefits: string[];
  ingredients: Ingredient[];
  dosage: string;
  mizaj: string;
  weight: string;
  images: string[];
  featured?: boolean;
  bestseller?: boolean;
  concerns: string[];
}

export interface Collection {
  slug: CollectionSlug;
  name: string;
  urdu: string;
  description: string;
  image: string;
  productCount: number;
  color: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
