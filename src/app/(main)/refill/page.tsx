'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import { mockProducts } from '@/lib/data';
import { GlassWater, CheckCircle, ChevronLeft, Droplet, ShoppingBag } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

type Step = 'initial' | 'own_bottle' | 'buy_bottle' | 'refilling' | 'success';

export default function RefillPage() {
  const [step, setStep] = useState<Step>('initial');
  const [selectedProduct, setSelectedProduct] = useState<string>('');
  const [refillVolume, setRefillVolume] = useState<number>(100);
  const [bottleSize, setBottleSize] = useState<number>(0);
  const [progress, setProgress] = useState(0);

  const handleStartRefill = () => {
    if (!selectedProduct) return;
    setProgress(0);
    setStep('refilling');
  };

  const handleBuyBottle = (size: number) => {
    setBottleSize(size);
    setRefillVolume(size);
    setStep('own_bottle');
  };
  
  const resetFlow = () => {
    setStep('initial');
    setSelectedProduct('');
    setRefillVolume(100);
    setBottleSize(0);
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
        setStep('success');
      }, 500);
    }
    return () => {
      clearTimeout(timer);
    };
  }, [step, progress]);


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
              <Button size="lg" className="h-20 flex flex-col gap-1" onClick={() => setStep('own_bottle')}>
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
                    <CardDescription>Our bottles are made from 100% recycled plastic.</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="grid grid-cols-3 gap-4">
                {[100, 250, 500].map(size => (
                    <Button key={size} variant="outline" className="h-24 flex-col text-lg" onClick={() => handleBuyBottle(size)}>
                        {size}
                        <span className="text-sm font-normal text-muted-foreground">mL</span>
                    </Button>
                ))}
            </CardContent>
           </>
        );
        
      case 'own_bottle':
        return (
          <>
            <CardHeader>
              <Button variant="ghost" size="sm" className="absolute top-4 left-4" onClick={() => setStep(bottleSize > 0 ? 'buy_bottle' : 'initial')}>
                 <ChevronLeft className="h-4 w-4" />
                 Back
              </Button>
              <div className="text-center pt-8">
                 <CardTitle className="font-headline text-2xl">{bottleSize > 0 ? `Refill your ${bottleSize}mL bottle` : "Refill Your Bottle"}</CardTitle>
                <CardDescription>Select a product and the volume you want to refill.</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium">Product</label>
                    <Select onValueChange={setSelectedProduct} value={selectedProduct}>
                        <SelectTrigger>
                            <SelectValue placeholder="Choose a product to refill" />
                        </SelectTrigger>
                        <SelectContent>
                            {mockProducts.map(product => (
                                <SelectItem key={product.id} value={product.id}>{product.name} ({product.category})</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-3">
                     <div className="flex justify-between items-end">
                        <label className="text-sm font-medium">Volume</label>
                        <span className="text-2xl font-bold text-primary">{refillVolume}mL</span>
                    </div>
                    <Slider 
                        value={[refillVolume]}
                        onValueChange={(value) => setRefillVolume(value[0])}
                        min={50}
                        max={bottleSize > 0 ? bottleSize : 1000}
                        step={10}
                        disabled={bottleSize > 0}
                    />
                    {bottleSize > 0 && <p className="text-xs text-muted-foreground text-center">Volume is fixed to your chosen bottle size.</p>}
                </div>
                <Button size="lg" className="w-full" onClick={handleStartRefill} disabled={!selectedProduct}>
                    Start Refill
                </Button>
            </CardContent>
          </>
        );

    case 'refilling':
        const selectedProd = mockProducts.find(p => p.id === selectedProduct);
        return (
             <>
                <CardHeader className="text-center">
                    <CardTitle className="font-headline text-2xl">Refilling in Progress</CardTitle>
                    <CardDescription>Please wait while we dispense {refillVolume}mL of {selectedProd?.name}.</CardDescription>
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
                    <CardDescription>
                        You have successfully refilled your bottle. Thank you for helping the planet!
                    </CardDescription>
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
        "w-full max-w-md transition-all duration-300",
        step === 'refilling' || step === 'success' ? "text-center" : ""
      )}>
        {renderStep()}
      </Card>
    </div>
  );
}
