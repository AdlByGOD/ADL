// Type definitions
export interface User {
  id: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  createdAt: Date;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number;
  image: string;
  beforeImage?: string;
  afterImage?: string;
}

export interface Booking {
  id: string;
  userId: string;
  serviceId: string;
  service: Service;
  bookingDate: Date;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  paymentStatus: 'unpaid' | 'paid' | 'failed';
  amount: number;
  notes?: string;
}

export interface Payment {
  id: string;
  bookingId: string;
  amount: number;
  mpesaReceiptNumber?: string;
  transactionStatus: 'pending' | 'success' | 'failed';
  phoneNumber: string;
}

export interface Review {
  id: string;
  userId: string;
  rating: number;
  comment: string;
}
