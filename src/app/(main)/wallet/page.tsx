'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockWallet, mockUser } from "@/lib/data";
import { Wallet as WalletIcon, Heart } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export default function WalletPage() {
  const { user } = useAuth();
  const isMockUser = user?.id === mockUser.id;

  const walletData = isMockUser ? mockWallet : { balance: 0, loyaltyPoints: 0 };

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
                 <Select>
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
              <Input id="amount" type="number" placeholder="0.00" />
            </div>
            <Button className="w-full">Proceed to Payment</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Wallet History</CardTitle>
            <CardDescription>Recent wallet activities.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {isMockUser ? (
              <>
                <div className="flex items-center justify-between">
                    <div>
                        <p className="font-medium">Refill Purchase</p>
                        <p className="text-sm text-muted-foreground">July 22, 2024</p>
                    </div>
                    <p className="font-semibold text-destructive">-₱250.00</p>
                </div>
                 <div className="flex items-center justify-between">
                    <div>
                        <p className="font-medium">Kiosk Cash-in</p>
                        <p className="text-sm text-muted-foreground">July 21, 2024</p>
                    </div>
                    <p className="font-semibold text-primary">+₱500.00</p>
                </div>
                 <div className="flex items-center justify-between">
                    <div>
                        <p className="font-medium">Refill Purchase</p>
                        <p className="text-sm text-muted-foreground">July 20, 2024</p>
                    </div>
                    <p className="font-semibold text-destructive">-₱135.00</p>
                </div>
              </>
            ) : (
              <div className="text-center text-muted-foreground py-4">
                <p>No wallet activity yet.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
