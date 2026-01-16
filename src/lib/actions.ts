
'use server';

import { getSmartPromoSuggestion as getSmartPromoSuggestionFlow } from '@/ai/flows/smart-promo-suggestions';
import type { SmartPromoSuggestionOutput } from '@/ai/flows/smart-promo-suggestions';

// Mock data for the AI call
const mockRefillHistory = [
  'Lavender Shampoo',
  'Rose Conditioner',
  'Citrus Body Wash',
];

const mockInventoryLevels = {
  'Lavender Shampoo': 5000,
  'Rose Conditioner': 3000,
  'Citrus Body Wash': 8000,
  'Ocean Breeze Dishwashing Liquid': 15000,
  'Unscented Lotion': 2000,
};

export async function getSmartPromoSuggestion(): Promise<SmartPromoSuggestionOutput> {
  try {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const suggestion = await getSmartPromoSuggestionFlow({
      refillHistory: mockRefillHistory,
      inventoryLevels: mockInventoryLevels,
    });
    return suggestion;
  } catch (error) {
    console.error('Error getting smart promo suggestion:', error);
    // Return a fallback suggestion in case of an error
    return {
      promoSuggestion: 'Enjoy 10% off on your next refill! We noticed you love floral scents.',
      productCombinationSuggestion: 'Try pairing our new Jasmine Hand Soap with your favorite Lavender Shampoo for a complete floral experience.'
    };
  }
}
