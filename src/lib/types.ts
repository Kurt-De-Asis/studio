export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: 'customer' | 'staff' | 'admin';
  membership: 'Free' | 'Basic' | 'Standard' | 'Premium';
};

export type Wallet = {
  balance: number;
  loyaltyPoints: number;
};

export type Brand = {
  id: string;
  name: string;
  pricePerMl: number;
};

export type Product = {
  id: string;
  name: string;
  category: 'Shampoo' | 'Conditioner' | 'Body Wash' | 'Lotion' | 'Dishwashing Liquid';
  brands: Brand[];
};

export type Transaction = {
  id: string;
  userId: string;
  date: string;
  product: string;
  brand: string;
  volume: number;
  price: number;
  plasticSaved: number;
  icon?: React.ComponentType<{ className?: string }>;
};

export type SustainabilityData = {
  totalMlRefilled: number;
  totalPlasticSavedGrams: number;
  monthlyRefills: { month: string; refills: number }[];
};
