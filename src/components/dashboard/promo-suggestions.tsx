"use client"

import { useState } from "react"
import { getSmartPromoSuggestion } from "@/lib/actions"
import type { SmartPromoSuggestionOutput } from "@/ai/flows/smart-promo-suggestions"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Wand2, Gift, ShoppingBag } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"

export function PromoSuggestions() {
  const [suggestion, setSuggestion] = useState<SmartPromoSuggestionOutput | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFetchSuggestion = async () => {
    setIsLoading(true)
    setError(null)
    setSuggestion(null)
    try {
      const result = await getSmartPromoSuggestion()
      setSuggestion(result)
    } catch (e) {
      setError("Failed to get suggestions. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="bg-accent/50 border-accent">
      <CardHeader>
        <div className="flex items-start justify-between">
            <div>
                <CardTitle className="flex items-center gap-2 font-headline">
                    <Wand2 className="h-6 w-6 text-primary" />
                    AI-Powered Suggestions
                </CardTitle>
                <CardDescription>Let us find the perfect promo for you.</CardDescription>
            </div>
            <Button onClick={handleFetchSuggestion} disabled={isLoading} size="sm">
                {isLoading ? "Thinking..." : "Generate"}
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading && (
            <div className="space-y-4">
                <div className="space-y-2">
                    <Skeleton className="h-5 w-1/4" />
                    <Skeleton className="h-4 w-full" />
                </div>
                <div className="space-y-2">
                    <Skeleton className="h-5 w-1/3" />
                    <Skeleton className="h-4 w-4/5" />
                </div>
            </div>
        )}
        {error && <p className="text-destructive text-sm">{error}</p>}
        {suggestion && !isLoading && (
            <div className="space-y-4">
                <div className="flex items-start gap-3">
                    <div className="bg-primary/20 text-primary p-2 rounded-lg">
                        <Gift className="h-5 w-5" />
                    </div>
                    <div>
                        <h4 className="font-semibold">Promo Suggestion</h4>
                        <p className="text-sm text-foreground/80">{suggestion.promoSuggestion}</p>
                    </div>
                </div>
                 <div className="flex items-start gap-3">
                    <div className="bg-primary/20 text-primary p-2 rounded-lg">
                        <ShoppingBag className="h-5 w-5" />
                    </div>
                    <div>
                        <h4 className="font-semibold">Product Combination</h4>
                        <p className="text-sm text-foreground/80">{suggestion.productCombinationSuggestion}</p>
                    </div>
                </div>
            </div>
        )}
         {!suggestion && !isLoading && !error && (
            <div className="text-center text-muted-foreground py-8">
                <p>Click &quot;Generate&quot; to get personalized offers!</p>
            </div>
        )}
      </CardContent>
    </Card>
  )
}
