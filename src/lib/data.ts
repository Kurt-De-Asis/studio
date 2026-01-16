import type { User, Wallet, Transaction, Product, SustainabilityData } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Droplets, GlassWater, Citrus, WashingMachine, SprayCan } from 'lucide-react';

const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar')?.imageUrl || '';

export const mockUser: User = {
  id: 'user-001',
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  avatarUrl: userAvatar,
  role: 'admin',
  membership: 'Premium',
};

export const mockWallet: Wallet = {
  balance: 1250.75,
  loyaltyPoints: 320,
};

export const mockProducts: Product[] = [
  { 
    id: 'prod-01', 
    name: 'Shampoo', 
    category: 'Shampoo', 
    brands: [
      { id: 'brand-sunsilk', name: 'Sunsilk', pricePerMl: 0.5 },
      { id: 'brand-pantene', name: 'Pantene', pricePerMl: 0.6 },
      { id: 'brand-headnshoulders', name: 'Head & Shoulders', pricePerMl: 0.65 },
      { id: 'brand-dove-shampoo', name: 'Dove', pricePerMl: 0.7 },
      { id: 'brand-tresemme-shampoo', name: 'Tresemmé', pricePerMl: 0.75 },
      { id: 'brand-garnier-shampoo', name: 'Garnier', pricePerMl: 0.55 },
      { id: 'brand-aussie-shampoo', name: 'Aussie', pricePerMl: 0.8 },
      { id: 'brand-humannature-shampoo', name: 'Human Nature', pricePerMl: 0.9 },
    ]
  },
  { 
    id: 'prod-02', 
    name: 'Conditioner', 
    category: 'Conditioner',
    brands: [
      { id: 'brand-creamsilk', name: 'Cream Silk', pricePerMl: 0.6 },
      { id: 'brand-sunsilk-cond', name: 'Sunsilk', pricePerMl: 0.5 },
      { id: 'brand-pantene-cond', name: 'Pantene', pricePerMl: 0.6 },
      { id: 'brand-headnshoulders-cond', name: 'Head & Shoulders', pricePerMl: 0.65 },
      { id: 'brand-dove-cond', name: 'Dove', pricePerMl: 0.7 },
      { id: 'brand-tresemme-cond', name: 'Tresemmé', pricePerMl: 0.75 },
      { id: 'brand-garnier-cond', name: 'Garnier', pricePerMl: 0.55 },
      { id: 'brand-aussie-cond', name: 'Aussie', pricePerMl: 0.8 },
      { id: 'brand-humannature-cond', name: 'Human Nature', pricePerMl: 0.9 },
    ]
  },
  { 
    id: 'prod-03', 
    name: 'Body Wash', 
    category: 'Body Wash',
    brands: [
      { id: 'brand-safeguard', name: 'Safeguard', pricePerMl: 0.45 },
      { id: 'brand-dove-bodywash', name: 'Dove', pricePerMl: 0.5 },
      { id: 'brand-palmolive', name: 'Palmolive', pricePerMl: 0.4 },
      { id: 'brand-nivea-bodywash', name: 'Nivea', pricePerMl: 0.55 },
      { id: 'brand-cetaphil-bodywash', name: 'Cetaphil', pricePerMl: 0.8 },
    ]
  },
  { 
    id: 'prod-04', 
    name: 'Lotion', 
    category: 'Lotion',
    brands: [
      { id: 'brand-nivea-lotion', name: 'Nivea', pricePerMl: 0.75 },
      { id: 'brand-jergens', name: 'Jergens', pricePerMl: 0.8 },
      { id: 'brand-vaseline', name: 'Vaseline', pricePerMl: 0.7 },
      { id: 'brand-avon', name: 'Avon', pricePerMl: 0.65 },
      { id: 'brand-humannature-lotion', name: 'Human Nature', pricePerMl: 0.9 },
      { id: 'brand-cetaphil-lotion', name: 'Cetaphil', pricePerMl: 1.0 },
    ]
  },
  { 
    id: 'prod-05', 
    name: 'Dishwashing Liquid', 
    category: 'Dishwashing Liquid',
    brands: [
      { id: 'brand-joy', name: 'Joy', pricePerMl: 0.3 },
      { id: 'brand-sunlight', name: 'Sunlight', pricePerMl: 0.25 },
      { id: 'brand-champion', name: 'Champion', pricePerMl: 0.2 },
      { id: 'brand-kalinisan', name: 'Kalinisan', pricePerMl: 0.18 },
      { id: 'brand-amway', name: 'Amway Home Dish Drops', pricePerMl: 0.5 },
    ]
  },
];

export const mockTransactions: Transaction[] = [
  { id: 'txn-001', userId: 'user-001', date: new Date().toLocaleDateString(), product: 'Shampoo', brand: 'Pantene', volume: 500, price: 300, plasticSaved: 50, icon: Droplets },
  { id: 'txn-002', userId: 'user-001', date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toLocaleDateString(), product: 'Body Wash', brand: 'Safeguard', volume: 300, price: 135, plasticSaved: 30, icon: GlassWater },
  { id: 'txn-003', userId: 'user-001', date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toLocaleDateString(), product: 'Dishwashing Liquid', brand: 'Joy', volume: 1000, price: 300, plasticSaved: 100, icon: Citrus },
  { id: 'txn-004', userId: 'user-001', date: new Date(Date.now() - 17 * 24 * 60 * 60 * 1000).toLocaleDateString(), product: 'Conditioner', brand: 'Cream Silk', volume: 400, price: 240, plasticSaved: 40, icon: WashingMachine },
  { id: 'txn-005', userId: 'user-001', date: new Date(Date.now() - 24 * 24 * 60 * 60 * 1000).toLocaleDateString(), product: 'Lotion', brand: 'Vaseline', volume: 200, price: 140, plasticSaved: 20, icon: SprayCan },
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
