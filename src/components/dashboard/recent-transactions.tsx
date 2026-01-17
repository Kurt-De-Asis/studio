'use client';

import { useAuth } from "@/hooks/use-auth";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import { Button } from "../ui/button"
import Link from "next/link"
import { ArrowUpRight, Droplets, GlassWater, Citrus, WashingMachine, SprayCan } from "lucide-react"
import type { LucideIcon } from "lucide-react";

// Create a mapping from string names to the actual icon components
const iconMap: { [key: string]: LucideIcon } = {
  Droplets,
  GlassWater,
  Citrus,
  WashingMachine,
  SprayCan,
};

// A small helper component to render the icon dynamically
const TransactionIcon = ({ name }: { name?: string }) => {
  const Icon = name && iconMap[name] ? iconMap[name] : Droplets;
  return <Icon className="h-6 w-6 text-primary" />;
};

export function RecentTransactions() {
  const { transactions } = useAuth();

  return (
    <Card>
      <CardHeader className="flex flex-row items-center">
        <div className="grid gap-2">
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>Your last few refills.</CardDescription>
        </div>
        <Button asChild size="sm" className="ml-auto gap-1">
          <Link href="/history">
            View All
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        {transactions && transactions.length > 0 ? (
          <div className="space-y-4">
            {transactions.slice(0, 4).map((transaction) => (
              <div key={transaction.id} className="flex items-center gap-4">
                <div className="bg-secondary p-2 rounded-lg">
                  <TransactionIcon name={transaction.icon} />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{transaction.product} ({transaction.brand})</p>
                  <p className="text-sm text-muted-foreground">{transaction.date}</p>
                </div>
                <div className="text-right">
                   <p className="font-semibold">-₱{transaction.price.toFixed(2)}</p>
                   <p className="text-sm text-muted-foreground">{transaction.volume}mL</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-muted-foreground py-4">
            <p>No transactions yet.</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
