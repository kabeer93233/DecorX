export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  image: string;
  description: string;
  rating: number;
  isNew?: boolean;
  width?: number;
  height?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  image?: string;
  icon?: any;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  image: string;
  text: string;
  rating: number;
}

export interface SavedDesign {
  id: string;
  roomImage: string;
  furnitureImage: string;
  resultImage: string;
  productId: string;
  productName: string;
  createdAt: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  fullName: string;
  phone: string;
  city: string;
  postalCode: string;
  paymentMethod: 'cod' | 'card';
  createdAt: string;
  status: 'pending' | 'processing' | 'delivered';
}