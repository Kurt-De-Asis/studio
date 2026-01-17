'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GlassWater, ChevronLeft, Droplet, ShoppingBag } from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { useAuth } from '@/hooks/use-auth';

type Step = 'initial' | 'show_qr';

export default function RefillPage() {
  const { user } = useAuth();
  const [step, setStep] = useState<Step>('initial');

  const resetFlow = () => {
    setStep('initial');
  }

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
                Do you have your own bottle, or would you like to buy a new Zerefilogy bottle?
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <Button size="lg" className="h-20 flex flex-col gap-1" onClick={() => setStep('show_qr')}>
                <GlassWater className="h-6 w-6" />
                <span>Use My Own Bottle</span>
              </Button>
               <Button size="lg" variant="outline" className="h-20 flex flex-col gap-1" onClick={() => setStep('show_qr')}>
                <ShoppingBag className="h-6 w-6" />
                <span>Buy a Zerefilogy Bottle</span>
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
      
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full p-4">
      <Card className={cn(
        "w-full max-w-md transition-all duration-300 relative"
      )}>
        {renderStep()}
      </Card>
    </div>
  );
}
