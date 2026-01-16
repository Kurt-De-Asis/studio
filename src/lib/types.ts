export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: 'customer' | 'staff' | 'admin';
  membership: 'Free' | 'Basic' | 'Standard' | 'Premium';
};

export type Wallet = {
  userId: string;
  balance: number;
  loyaltyPoints: number;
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

export type Product = {
  id: string;
  name: string;
  category: 'Shampoo' | 'Conditioner' | 'Body Wash' | 'Lotion' | 'Dishwashing Liquid';
  pricePerMl: number;
};

export type InventoryItem = {
  id: string;
  machineId: string;
  productName: string;
  brand: string;
  currentStockMl: number;
  capacityMl: number;
  lowStockThreshold: number;
};

export type SustainabilityData = {
  totalMlRefilled: number;
  totalPlasticSavedGrams: number;
  monthlyRefills: { month: string; refills: number }[];
};
