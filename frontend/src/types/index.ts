export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  previousPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  color: string;
  badge?: string;
  stock: number;
}

export interface Order {
  id: string;
  customer: string;
  email: string;
  date: string;
  total: number;
  status: "Delivered" | "Processing" | "Shipped" | "Cancelled";
  items: number;
}

export interface Customer {
  id: number;
  name: string;
  email: string;
  orders: number;
  spent: number;
  joined: string;
}

export type CartItem = {
  product: Product;
  quantity: number;
};
