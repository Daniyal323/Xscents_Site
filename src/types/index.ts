export type Gender = "men" | "women" | "unisex";
export type CollectionSlug =
  | "crazy-deals"
  | "best-seller"
  | "new-arrivals"
  | "men"
  | "women"
  | "unisex"
  | "oud-collection";

export interface Collection {
  id: number;
  slug: CollectionSlug;
  name: string;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  price: number;
  compare_at_price?: number;
  image_url: string;
  secondary_image_url?: string;
  model_3d_url?: string;
  category: "woody" | "floral" | "fresh" | "oriental" | "citrus" | "unisex";
  gender?: Gender;
  collections?: Collection[];
  top_notes?: string;
  heart_notes?: string;
  base_notes?: string;
  size_ml: number;
  in_stock: boolean;
  featured?: boolean;
  is_new_arrival?: boolean;
  deal_discount?: number;
}

export interface CartItem {
  productId: string;
  product: Product;
  quantity: number;
  size: string;
}

export interface Order {
  id: string;
  email: string;
  name: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  items: { product_id: string; quantity: number; size_ml: number; price: number }[];
  total: number;
  status: "pending" | "confirmed" | "shipped" | "cancelled";
  createdAt: string;
}

export type OrderPayload = Omit<Order, "id" | "status" | "createdAt">;
