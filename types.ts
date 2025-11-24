export enum Page {
  HOME = 'HOME',
  SHOP_PROFILE = 'SHOP_PROFILE',
  CUSTOMER_PROFILE = 'CUSTOMER_PROFILE',
  ADMIN = 'ADMIN'
}

export interface Equipment {
  id: string;
  name: string;
  category: 'Tenda' | 'Tas' | 'Masak' | 'Aksesoris';
  price: number; // per night
  image: string;
  available: boolean;
  description: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  joinDate: string;
  activeRentals: number;
}

export interface Review {
  id: string;
  customerId: string;
  rating: number; // 1-5
  comment: string;
  date: string;
}

export interface SatisfactionStats {
  average: number;
  total: number;
  distribution: { [key: number]: number };
}