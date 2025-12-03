export interface Color {
  name: string;
  hex: string;
  class: string; // Tailwind class for bg
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  colors: Color[];
  sizes: string[];
}

export interface CartItem extends Product {
  selectedColor: Color;
  selectedSize: string;
  quantity: number;
  cartItemId: string; // Unique ID for the cart entry (product + variant)
}