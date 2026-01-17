
'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import type { User } from '@/lib/types';

const membershipTiers = [
  {
    name: "Basic",
    price: 199,
    perks: [
      "5% discount on all refills",
      "Earn 1.2x loyalty points",
      "Monthly eco-newsletter",
    ],
  },
  {
    name: "Standard",
    price: 299,
    perks: [
      "10% discount on all refills",
      "Earn 1.5x loyalty points",
      "Monthly eco-newsletter",
      "Early access to new products",
    ],
  },
  {
    name: "Premium",
    price: 399,
    perks: [
      "15% discount on all refills",
      "Earn 2x loyalty points",
      "Monthly eco-newsletter",
      "Early access to new products",
      "One free 250mL refill per month",
    ],
    isPopular: true,
  },
];

export default function BillingPage() {
  const { user, updateMembership } = useAuth();
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<typeof membershipTiers[0] | null>(null);
  
  const handleUpgradeClick = (tier: typeof membershipTiers[0]) => {
    if (user?.membership === tier.name) return;
    setSelectedTier(tier);
    setIsConfirmOpen(true);
  };

  const handleConfirmUpgrade = () => {
    if (!selectedTier) return;
    updateMembership(selectedTier.name as 'Basic' | 'Standard' | 'Premium');
    setIsConfirmOpen(false);
    setSelectedTier(null);
  };
  
  const tiers = membershipTiers.map(tier => ({
    ...tier,
    isCurrent: user?.membership === tier.name,
  }));

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Membership & Billing</h1>
        <p className="text-muted-foreground">Upgrade your plan to unlock exclusive perks and save more.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {tiers.map((tier) => (
          <Card key={tier.name} className={cn(
            "flex flex-col",
            tier.isCurrent && "border-primary ring-2 ring-primary",
            tier.isPopular && "relative"
          )}>
            {tier.isPopular && !tier.isCurrent && <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 px-3 py-1 text-sm font-semibold tracking-wider text-primary-foreground bg-primary rounded-full">MOST POPULAR</div>}
            <CardHeader>
              <CardTitle className="font-headline text-2xl">{tier.name}</CardTitle>
              <CardDescription>
                <span className="text-3xl font-bold text-foreground">₱{tier.price}</span>
                <span className="text-muted-foreground">/month</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-3">
              <p className="text-sm text-muted-foreground">Includes:</p>
              <ul className="space-y-2">
                {tier.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary mt-0.5" />
                    <span className="text-sm">{perk}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" disabled={tier.isCurrent} onClick={() => handleUpgradeClick(tier)}>
                {tier.isCurrent ? "Current Plan" : "Upgrade"}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      <AlertDialog open={isConfirmOpen} onOpenChange={setIsConfirmOpen}>
          <AlertDialogContent>
              <AlertDialogHeader>
                  <AlertDialogTitle>Confirm Membership Upgrade</AlertDialogTitle>
                  <AlertDialogDescription>
                      Are you sure you want to upgrade to the {selectedTier?.name} plan for ₱{selectedTier?.price.toFixed(2)}/month? This amount will be deducted from your wallet balance.
                  </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleConfirmUpgrade}>Confirm & Pay</AlertDialogAction>
              </AlertDialogFooter>
          </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
