'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/hooks/use-auth";
import { Wallet as WalletIcon, Heart } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useToast } from '@/hooks/use-toast';

export default function WalletPage() {
  const { wallet, transactions, addFunds } = useAuth();
  const { toast } = useToast();
  
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  
  const walletData = wallet || { balance: 0, loyaltyPoints: 0 };
  
  const handleProceed = () => {
    const numAmount = parseFloat(amount);
    if (!paymentMethod || !numAmount || numAmount <= 0) {
      toast({
        variant: "destructive",
        title: "Invalid Input",
        description: "Please select a payment method and enter a valid amount.",
      });
      return;
    }
    setIsConfirmOpen(true);
  };

  const handleConfirmCashIn = () => {
    addFunds(parseFloat(amount));
    setIsConfirmOpen(false);
    setAmount('');
    setPaymentMethod('');
  };

  // Create a mock wallet history from transactions for display
  const walletHistory = transactions
    .map(tx => ({ type: 'Refill Purchase', date: tx.date, amount: -tx.price }))
    .slice(0, 3); // Show recent 3 for simplicity


  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">My Wallet</h1>
        <p className="text-muted-foreground">Manage your balance and view transactions.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="bg-primary text-primary-foreground">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Balance</CardTitle>
            <WalletIcon className="h-4 w-4 text-primary-foreground/70" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">₱{walletData.balance.toFixed(2)}</div>
            <p className="text-xs text-primary-foreground/80">Available for refills</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Loyalty Points</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{walletData.loyaltyPoints}</div>
            <p className="text-xs text-muted-foreground">Redeem for discounts</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Cash In</CardTitle>
            <CardDescription>Add funds to your digital wallet.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="space-y-2">
                <Label htmlFor="payment-method">Payment Method</Label>
                 <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                  <SelectTrigger id="payment-method">
                    <SelectValue placeholder="Select a method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="gcash">GCash</SelectItem>
                    <SelectItem value="maya">Maya</SelectItem>
                    <SelectItem value="bank">Bank Transfer</SelectItem>
                    <SelectItem value="kiosk">Kiosk Cash-in</SelectItem>
                  </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <Input id="amount" type="number" placeholder="0.00" value={amount} onChange={(e) => setAmount(e.target.value)} />
            </div>
            <Button className="w-full" onClick={handleProceed}>Proceed to Payment</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Wallet History</CardTitle>
            <CardDescription>Recent wallet activities.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {walletHistory.length > 0 ? (
              walletHistory.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                    <div>
                        <p className="font-medium">{item.type}</p>
                        <p className="text-sm text-muted-foreground">{item.date}</p>
                    </div>
                    <p className={`font-semibold ${item.amount < 0 ? 'text-destructive' : 'text-primary'}`}>
                      {item.amount < 0 ? `-₱${(-item.amount).toFixed(2)}` : `+₱${item.amount.toFixed(2)}`}
                    </p>
                </div>
              ))
            ) : (
              <div className="text-center text-muted-foreground py-4">
                <p>No wallet activity yet.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <AlertDialog open={isConfirmOpen} onOpenChange={setIsConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Cash-in</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to add ₱{parseFloat(amount || '0').toFixed(2)} to your wallet using {paymentMethod}?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmCashIn}>Confirm</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
