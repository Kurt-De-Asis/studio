import type { User, Wallet, Transaction, Product, InventoryItem, SustainabilityData } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Droplets, GlassWater, HandSoap, WashingMachine, SprayCan } from 'lucide-react';

const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar')?.imageUrl || '';

export const mockUser: User = {
  id: 'user-001',
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  avatarUrl: userAvatar,
  role: 'customer',
  membership: 'Premium',
};

export const mockWallet: Wallet = {
  userId: 'user-001',
  balance: 1250.75,
  loyaltyPoints: 320,
};

export const mockProducts: Product[] = [
  { id: 'prod-01', name: 'Ocean Breeze', category: 'Shampoo', pricePerMl: 0.5 },
  { id: 'prod-02', name: 'Silk & Shine', category: 'Conditioner', pricePerMl: 0.55 },
  { id: 'prod-03', name: 'Citrus Burst', category: 'Body Wash', pricePerMl: 0.45 },
  { id: 'prod-04', name: 'Aloe Vera', category: 'Lotion', pricePerMl: 0.6 },
  { id: 'prod-05', name: 'Lemon Power', category: 'Dishwashing Liquid', pricePerMl: 0.3 },
];

export const mockTransactions: Transaction[] = [
  { id: 'txn-001', userId: 'user-001', date: '2024-07-22', product: 'Ocean Breeze', brand: 'AquaFresh', volume: 500, price: 250, plasticSaved: 50, icon: Droplets },
  { id: 'txn-002', userId: 'user-001', date: '2024-07-20', product: 'Citrus Burst', brand: 'Zest', volume: 300, price: 135, plasticSaved: 30, icon: GlassWater },
  { id: 'txn-003', userId: 'user-001', date: '2024-07-15', product: 'Lemon Power', brand: 'Sparkle', volume: 1000, price: 300, plasticSaved: 100, icon: HandSoap },
  { id: 'txn-004', userId: 'user-001', date: '2024-07-05', product: 'Silk & Shine', brand: 'Silky', volume: 400, price: 220, plasticSaved: 40, icon: WashingMachine },
  { id: 'txn-005', userId: 'user-001', date: '2024-06-28', product: 'Aloe Vera', brand: 'Soothe', volume: 200, price: 120, plasticSaved: 20, icon: SprayCan },
];

export const mockSustainabilityData: SustainabilityData = {
    totalMlRefilled: mockTransactions.reduce((acc, t) => acc + t.volume, 0),
    totalPlasticSavedGrams: mockTransactions.reduce((acc, t) => acc + t.plasticSaved, 0),
    monthlyRefills: [
        { month: 'Jan', refills: 1500 },
        { month: 'Feb', refills: 1800 },
        { month: 'Mar', refills: 2200 },
        { month: 'Apr', refills: 2000 },
        { month: 'May', refills: 2500 },
        { month: 'Jun', refills: 2300 },
        { month: 'Jul', refills: 2800 },
    ],
};
