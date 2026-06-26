export interface MenuItem {
  id: string;
  name: string;
  category: 'bread' | 'pastry' | 'coffee' | 'brunch';
  price: number;
  description: string;
  rating: number;
  reviewsCount: number;
  image: string;
  tags: string[]; // e.g. ["Organic", "Vegan", "Gluten-Free", "House Special"]
  ingredients: string[];
  calories: number;
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  notes?: string;
  status: 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  tag: string; // e.g. "Local Guide", "Regular Customer"
}

export interface CateringEstimate {
  breadPlatterCount: number;
  pastryPlatterCount: number;
  coffeeUrnCount: number;
  guestCount: number;
  deliveryNeeded: boolean;
  estimatedCost: number;
}

export interface PitchConfig {
  upfrontPrice: number;
  monthlyRetainer: number;
  averageOrderValue: number;
  newCustomersPerDay: number;
  maintenanceMonths: number;
}
