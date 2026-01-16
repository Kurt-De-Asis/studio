'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { mockTransactions, mockUser } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/use-auth";
import type { Transaction } from "@/lib/types";

export default function HistoryPage() {
  const { user } = useAuth();
  const isMockUser = user?.id === mockUser.id;
  const transactions: Transaction[] = isMockUser ? mockTransactions : [];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Transaction History</h1>
        <p className="text-muted-foreground">A detailed record of all your refills.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Refill Log</CardTitle>
          <CardDescription>Browse through your past refill transactions.</CardDescription>
        </CardHeader>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Product</TableHead>
              <TableHead>Brand</TableHead>
              <TableHead className="text-right">Volume (mL)</TableHead>
              <TableHead className="text-right">Plastic Saved (g)</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.length > 0 ? (
              transactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell>{transaction.date}</TableCell>
                  <TableCell className="font-medium">{transaction.product}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{transaction.brand}</Badge>
                  </TableCell>
                  <TableCell className="text-right">{transaction.volume}</TableCell>
                  <TableCell className="text-right text-primary font-semibold">{transaction.plasticSaved}</TableCell>
                  <TableCell className="text-right font-medium">₱{transaction.price.toFixed(2)}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="text-center h-24">
                  No transactions yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
