'use client';

import { mockTransactions, mockUser } from "@/lib/data"
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import { Button } from "../ui/button"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { useAuth } from "@/hooks/use-auth";
import type { Transaction } from "@/lib/types";

export function RecentTransactions() {
  const { user } = useAuth();
  const isMockUser = user?.id === mockUser.id;
  const transactions: Transaction[] = isMockUser ? mockTransactions : [];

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
        {transactions.length > 0 ? (
          <div className="space-y-4">
            {transactions.slice(0, 4).map((transaction) => (
              <div key={transaction.id} className="flex items-center gap-4">
                <div className="bg-secondary p-2 rounded-lg">
                  {transaction.icon && <transaction.icon className="h-6 w-6 text-primary" />}
                </div>
                <div className="flex-1">
                  <p className="font-medium">{transaction.product}</p>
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
