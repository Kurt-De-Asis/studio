'use server';

/**
 * @fileOverview Provides smart promo suggestions based on user refill history and inventory levels.
 *
 * - getSmartPromoSuggestion - A function that suggests relevant promos and product combinations.
 * - SmartPromoSuggestionInput - The input type for the getSmartPromoSuggestion function.
 * - SmartPromoSuggestionOutput - The return type for the getSmartPromoSuggestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartPromoSuggestionInputSchema = z.object({
  refillHistory: z
    .array(z.string())
    .describe('The user refill history, array of product names.'),
  inventoryLevels: z
    .record(z.number())
    .describe('The current inventory levels for each product.'),
});
export type SmartPromoSuggestionInput = z.infer<typeof SmartPromoSuggestionInputSchema>;

const SmartPromoSuggestionOutputSchema = z.object({
  promoSuggestion: z.string().describe('A suggested promo for the user.'),
  productCombinationSuggestion: z
    .string()
    .describe('A suggested product combination for the user.'),
});
export type SmartPromoSuggestionOutput = z.infer<typeof SmartPromoSuggestionOutputSchema>;

export async function getSmartPromoSuggestion(
  input: SmartPromoSuggestionInput
): Promise<SmartPromoSuggestionOutput> {
  return smartPromoSuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartPromoSuggestionPrompt',
  input: {schema: SmartPromoSuggestionInputSchema},
  output: {schema: SmartPromoSuggestionOutputSchema},
  prompt: `You are a marketing expert at zerefilogy, a zero-waste refill store. Based on a customer's refill history and current inventory levels, you will suggest relevant promos and product combinations.

Refill History: {{{refillHistory}}}
Inventory Levels: {{{inventoryLevels}}}

Suggest a promo that would be relevant to the user, and a product combination that they might enjoy. Use clear and concise language.
`,
});

const smartPromoSuggestionFlow = ai.defineFlow(
  {
    name: 'smartPromoSuggestionFlow',
    inputSchema: SmartPromoSuggestionInputSchema,
    outputSchema: SmartPromoSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
