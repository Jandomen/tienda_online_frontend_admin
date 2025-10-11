export interface Product {
  _id?: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  stock: number;
  currency: string;
}

export interface ProductResponse {
  _id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  stock: number;
  currency: string;
}