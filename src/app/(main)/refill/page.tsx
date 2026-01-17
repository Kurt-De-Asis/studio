'use client';

import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";
import { mockProducts } from '@/lib/data';
import { GlassWater, CheckCircle, ChevronLeft, Droplet, ShoppingBag, Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import type { Product, Brand } from '@/lib/types';
import { membershipTiers } from '@/context/auth-context';

type Step = 'initial' | 'buy_bottle' | 'product_selection' | 'payment' | 'refilling' | 'success' | 'show_qr';

const BOTTLE_PRICES: Record<number, number> = {
  100: 15,
  250: 25,
  500: 35,
};

export default function RefillPage() {
  const { wallet, addTransaction, user } = useAuth();
  const { toast } = useToast();

  const [step, setStep] = useState<Step>('initial');
  
  const [selectedProductId, setSelectedProductId] = useState<string>('');
  const [selectedBrandId, setSelectedBrandId] = useState<string>('');
  const [refillVolume, setRefillVolume] = useState<number>(0);
  
  const [bottleSize, setBottleSize] = useState<number>(0);
  const [bottlePrice, setBottlePrice] = useState<number>(0);
  
  const [progress, setProgress] = useState(0);
  const [isFundsAlertOpen, setIsFundsAlertOpen] = useState(false);

  const selectedProduct = useMemo(() => mockProducts.find(p => p.id === selectedProductId), [selectedProductId]);
  const selectedBrand = useMemo(() => selectedProduct?.brands.find(b => b.id === selectedBrandId), [selectedProduct, selectedBrandId]);
  
  const currentTier = user ? membershipTiers[user.membership] : membershipTiers['Free'];
  const discount = currentTier.discount;
  
  const refillPrice = useMemo(() => {
    if (!selectedBrand) return 0;
    return refillVolume * selectedBrand.pricePerMl;
  }, [refillVolume, selectedBrand]);

  const discountedRefillPrice = useMemo(() => {
    return refillPrice * (1 - discount);
  }, [refillPrice, discount]);

  const totalPrice = useMemo(() => bottlePrice + discountedRefillPrice, [bottlePrice, discountedRefillPrice]);

  const handleStartRefill = () => {
    if (totalPrice <= 0) return;
    if (wallet && wallet.balance < totalPrice) {
        setIsFundsAlertOpen(true);
        return;
    }
    setStep('payment');
  };

  const handleConfirmPayment = () => {
    if (!selectedProduct || !selectedBrand) return;

    const transactionPrice = refillPrice + bottlePrice;
    
    addTransaction({
        product: selectedProduct.name,
        brand: selectedBrand.name,
        volume: refillVolume,
        price: transactionPrice,
        plasticSaved: bottleSize > 0 ? bottleSize / 10 : refillVolume / 10,
        icon: 'Droplet'
    });

    setProgress(0);
    setStep('refilling');
  }

  const handleBuyBottle = (size: number) => {
    setBottleSize(size);
    setBottlePrice(BOTTLE_PRICES[size]);
    setRefillVolume(size);
    setStep('product_selection');
  };
  
  const resetFlow = () => {
    setStep('initial');
    setSelectedProductId('');
    setSelectedBrandId('');
    setRefillVolume(0);
    setBottleSize(0);
    setBottlePrice(0);
    setProgress(0);
  }

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (step === 'refilling' && progress < 100) {
      timer = setTimeout(() => {
        setProgress(prev => prev + 10);
      }, 300);
    } else if (step === 'refilling' && progress >= 100) {
      setTimeout(() => {
        toast({ title: "Refill Complete!", description: "Thank you for helping the planet!" });
        setStep('success');
      }, 500);
    }
    return () => {
      clearTimeout(timer);
    };
  }, [step, progress, toast]);


  const renderStep = () => {
    switch (step) {
      case 'initial':
        return (
          <>
            <CardHeader className="text-center">
              <div className="mx-auto bg-primary/20 text-primary p-3 rounded-full mb-4">
                <Droplet className="h-8 w-8" />
              </div>
              <CardTitle className="font-headline text-3xl">Ready to Refill?</CardTitle>
              <CardDescription>
                Do you have your own bottle, or would you like to buy one from us?
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <Button size="lg" className="h-20 flex flex-col gap-1" onClick={() => setStep('show_qr')}>
                <GlassWater className="h-6 w-6" />
                <span>Use My Own Bottle</span>
              </Button>
               <Button size="lg" variant="outline" className="h-20 flex flex-col gap-1" onClick={() => setStep('buy_bottle')}>
                <ShoppingBag className="h-6 w-6" />
                <span>Buy a New Bottle</span>
              </Button>
            </CardContent>
          </>
        );

      case 'show_qr':
        return (
          <>
            <CardHeader>
              <Button variant="ghost" size="sm" className="absolute top-4 left-4" onClick={() => setStep('initial')}>
                  <ChevronLeft className="h-4 w-4" />
                  Back
              </Button>
              <div className="text-center pt-8">
                  <CardTitle className="font-headline text-2xl">Scan to Start Refill</CardTitle>
                  <CardDescription>Present this QR code to the Zerefilogy machine scanner.</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-6">
              {user && (
                <div className="p-4 bg-white rounded-lg border">
                  <Image
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(JSON.stringify({ userId: user.id }))}`}
                    width={220}
                    height={220}
                    alt="QR Code for user identification"
                  />
                </div>
              )}
              <div className="text-sm text-muted-foreground text-center max-w-sm space-y-2">
                  <p>1. Scan this code on the machine to identify your account.</p>
                  <p>2. Select your product, brand, and volume on the machine's screen.</p>
                  <p>3. Complete the payment and refill process using the machine.</p>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant="outline" onClick={resetFlow}>
                  Done
              </Button>
            </CardFooter>
          </>
        );
      
      case 'buy_bottle':
        return (
           <>
            <CardHeader>
                <Button variant="ghost" size="sm" className="absolute top-4 left-4" onClick={() => setStep('initial')}>
                    <ChevronLeft className="h-4 w-4" />
                    Back
                </Button>
                <div className="text-center pt-8">
                    <CardTitle className="font-headline text-2xl">Choose a Bottle Size</CardTitle>
                    <CardDescription>Our bottles are made from 100% recycled plastic. Prices listed below.</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="grid grid-cols-3 gap-4">
                {Object.entries(BOTTLE_PRICES).map(([size, price]) => (
                    <Button key={size} variant="outline" className="h-24 flex-col text-lg" onClick={() => handleBuyBottle(Number(size))}>
                        {size}mL
                        <span className="text-sm font-normal text-muted-foreground">₱{price}</span>
                    </Button>
                ))}
            </CardContent>
           </>
        );
        
      case 'product_selection':
        return (
          <>
            <CardHeader>
              <Button variant="ghost" size="sm" className="absolute top-4 left-4" onClick={() => {
                  setStep('buy_bottle');
                  setSelectedProductId('');
                  setSelectedBrandId('');
              }}>
                 <ChevronLeft className="h-4 w-4" />
                 Back
              </Button>
              <div className="text-center pt-8">
                 <CardTitle className="font-headline text-2xl">{`Refill your new ${bottleSize}mL bottle`}</CardTitle>
                <CardDescription>Select a product and brand to continue.</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>Product</Label>
                        <Select onValueChange={v => {setSelectedProductId(v); setSelectedBrandId('')}} value={selectedProductId}>
                            <SelectTrigger><SelectValue placeholder="Choose product" /></SelectTrigger>
                            <SelectContent>
                                {mockProducts.map(product => (
                                    <SelectItem key={product.id} value={product.id}>{product.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label>Brand</Label>
                        <Select onValueChange={setSelectedBrandId} value={selectedBrandId} disabled={!selectedProduct}>
                            <SelectTrigger><SelectValue placeholder="Choose brand" /></SelectTrigger>
                            <SelectContent>
                                {selectedProduct?.brands.map(brand => (
                                    <SelectItem key={brand.id} value={brand.id}>{brand.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <div className="space-y-3 pt-4">
                     <div className="flex justify-between items-baseline">
                        <Label>Volume:</Label>
                        <span className="text-xl font-bold text-muted-foreground">{refillVolume}mL</span>
                    </div>
                    {selectedBrand && (
                        <>
                            <div className="flex justify-between items-baseline text-sm">
                                <Label>Refill Price:</Label>
                                <span className="text-muted-foreground">₱{refillPrice.toFixed(2)}</span>
                            </div>
                            {discount > 0 && (
                                <div className="flex justify-between items-baseline text-sm text-primary">
                                    <Label>Membership Discount ({discount * 100}%):</Label>
                                    <span>-₱{(refillPrice - discountedRefillPrice).toFixed(2)}</span>
                                </div>
                            )}
                        </>
                    )}
                    {bottleSize > 0 && (
                         <div className="flex justify-between items-baseline text-sm">
                            <Label>Bottle Price:</Label>
                            <span className="text-muted-foreground">₱{bottlePrice.toFixed(2)}</span>
                        </div>
                    )}
                </div>
                <CardFooter className="flex-col gap-4 p-0 pt-4">
                    <div className="w-full flex justify-between items-center text-lg font-bold p-3 bg-muted rounded-md">
                        <span>Total Price:</span>
                        <span className="text-primary">₱{totalPrice.toFixed(2)}</span>
                    </div>
                    <Button size="lg" className="w-full" onClick={handleStartRefill} disabled={!selectedBrandId || totalPrice <= 0}>
                        Proceed to Payment
                    </Button>
                </CardFooter>
            </CardContent>
          </>
        );

    case 'payment':
        return (
            <>
              <CardHeader>
                <Button variant="ghost" size="sm" className="absolute top-4 left-4" onClick={() => setStep('product_selection')}>
                   <ChevronLeft className="h-4 w-4" />
                   Back
                </Button>
                <div className="text-center pt-8">
                   <CardTitle className="font-headline text-2xl">Confirm Your Order</CardTitle>
                  <CardDescription>Review your items and confirm payment.</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                  <Card className="p-4 space-y-3">
                      <div className="flex justify-between"><span>Product:</span><span className="font-medium">{selectedProduct?.name}</span></div>
                      <div className="flex justify-between"><span>Brand:</span><span className="font-medium">{selectedBrand?.name}</span></div>
                      <div className="flex justify-between"><span>Volume:</span><span className="font-medium">{refillVolume}mL</span></div>
                      {bottleSize > 0 && <div className="flex justify-between"><span>New Bottle:</span><span className="font-medium">{bottleSize}mL</span></div>}
                      <div className="flex justify-between"><span>Refill Price:</span><span className="font-medium">₱{refillPrice.toFixed(2)}</span></div>
                      {discount > 0 && <div className="flex justify-between text-primary"><span>Discount:</span><span className="font-medium">-₱{(refillPrice - discountedRefillPrice).toFixed(2)}</span></div>}
                  </Card>
                   <div className="w-full flex justify-between items-center text-xl font-bold p-4 bg-muted rounded-md">
                        <span>Total:</span>
                        <span className="text-primary">₱{totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                        <Wallet className="h-4 w-4" />
                        <span>Wallet Balance: ₱{wallet?.balance.toFixed(2)}</span>
                    </div>
              </CardContent>
              <CardFooter>
                 <Button size="lg" className="w-full" onClick={handleConfirmPayment}>
                    Pay & Start Refill
                </Button>
              </CardFooter>
            </>
        );
        
    case 'refilling':
        return (
             <>
                <CardHeader className="text-center">
                    <CardTitle className="font-headline text-2xl">Refilling in Progress</CardTitle>
                    <CardDescription>Please wait while we dispense {refillVolume}mL of {selectedProduct?.name}.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center space-y-4 pt-8">
                    <Progress value={progress} className="w-full" />
                    <p className="text-lg font-semibold text-primary">{progress}%</p>
                    <p className="text-sm text-muted-foreground">This will just take a moment...</p>
                </CardContent>
             </>
        );
        
    case 'success':
        return (
            <>
                <CardHeader className="text-center">
                    <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full mb-4">
                        <CheckCircle className="h-8 w-8" />
                    </div>
                    <CardTitle className="font-headline text-3xl">Refill Complete!</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                    <Button size="lg" onClick={resetFlow}>
                        Start Another Refill
                    </Button>
                     <Button size="lg" variant="outline" asChild>
                        <Link href="/dashboard">Go to Dashboard</Link>
                    </Button>
                </CardContent>
            </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full p-4">
      <Card className={cn(
        "w-full max-w-md transition-all duration-300 relative",
        step === 'refilling' || step === 'success' ? "text-center" : ""
      )}>
        {renderStep()}
      </Card>
      <AlertDialog open={isFundsAlertOpen} onOpenChange={setIsFundsAlertOpen}>
          <AlertDialogContent>
              <AlertDialogHeader>
                  <AlertDialogTitle>Insufficient Funds</AlertDialogTitle>
                  <AlertDialogDescription>
                      Your wallet balance is not enough to complete this transaction. Please add funds to your wallet.
                  </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction asChild>
                      <Link href="/wallet">Add Funds</Link>
                  </AlertDialogAction>
              </AlertDialogFooter>
          </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
