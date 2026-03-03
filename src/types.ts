export interface CA {
  id: number;
  name: string;
  specialization: string;
  experience: number;
  rating: number;
  price: number;
  image: string;
}

export interface Consultation {
  id: number;
  user_id: number;
  ca_id: number;
  ca_name: string;
  specialization: string;
  status: string;
  date: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'user' | 'ca';
}
