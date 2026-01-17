
'use client';

import { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GlassWater, ChevronLeft, Droplet, ShoppingBag, CheckCircle, Wallet, Wind, QrCode, Camera, Download } from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { useAuth } from '@/hooks/use-auth';
import { mockProducts } from '@/lib/data';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Label } from '@/components/ui/label';
import type { Transaction } from '@/lib/types';

// Let's define the steps
type Step = 
  | 'initial'
  // "Own Bottle" flow
  | 'show_user_qr'
  | 'scan_own_bottle'
  | 'refill_own_bottle'
  | 'payment_own_bottle'
  // "Buy Bottle" flow
  | 'select_bottle_size'
  | 'scan_new_bottle'
  | 'refill_new_bottle'
  | 'payment_new_bottle'
  // Common steps
  | 'processing_refill'
  | 'success';

const newBottleOptions = [
    { size: 250, price: 50 },
    { size: 500, price: 80 },
    { size: 1000, price: 120 },
];

const refillVolumeOptions = [100, 250, 500, 1000];


export default function RefillPage() {
  const { user, wallet, addTransaction, membershipTiers } = useAuth();
  const { toast } = useToast();
  const [step, setStep] = useState<Step>('initial');
  
  // State for flows
  const [isOwnBottleFlow, setIsOwnBottleFlow] = useState(false);
  const [selectedNewBottle, setSelectedNewBottle] = useState<{ size: number; price: number } | null>(null);
  const [refillVolume, setRefillVolume] = useState<number | null>(null);
  const [selectedProductId, setSelectedProductId] = useState('');
  const [selectedBrandId, setSelectedBrandId] = useState('');
  
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | undefined>(undefined);
  const [isScanning, setIsScanning] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const downloadLinkRef = useRef<HTMLAnchorElement>(null);
  
  const [progress, setProgress] = useState(0);
  const [finalTransactionDetails, setFinalTransactionDetails] = useState<Omit<Transaction, 'id' | 'userId' | 'date'> | null>(null);

  const selectedProduct = useMemo(() => mockProducts.find(p => p.id === selectedProductId), [selectedProductId]);
  const selectedBrand = useMemo(() => selectedProduct?.brands.find(b => b.id === selectedBrandId), [selectedProduct, selectedBrandId]);
  
  const buyBottleRefillPrice = useMemo(() => {
    if (!selectedBrand || !selectedNewBottle) return 0;
    const currentTierName = user?.membership || 'Free';
    const currentTier = membershipTiers[currentTierName];
    const price = selectedNewBottle.size * selectedBrand.pricePerMl;
    return price * (1 - currentTier.discount);
  }, [selectedBrand, selectedNewBottle, user?.membership, membershipTiers]);

  const totalNewBottlePrice = useMemo(() => {
    if (!selectedNewBottle) return 0;
    return selectedNewBottle.price + buyBottleRefillPrice;
  }, [selectedNewBottle, buyBottleRefillPrice]);

  const ownBottleRefillPrice = useMemo(() => {
    if (!selectedBrand || !refillVolume) return 0;
    const currentTierName = user?.membership || 'Free';
    const currentTier = membershipTiers[currentTierName];
    const price = refillVolume * selectedBrand.pricePerMl;
    return price * (1 - currentTier.discount);
}, [selectedBrand, refillVolume, user?.membership, membershipTiers]);


  const resetFlow = useCallback(() => {
    setStep('initial');
    setSelectedNewBottle(null);
    setRefillVolume(null);
    setSelectedProductId('');
    setSelectedBrandId('');
    setProgress(0);
    setIsScanning(false);
    setIsOwnBottleFlow(false);
    setFinalTransactionDetails(null);
    // Stop camera stream
    if (videoRef.current && videoRef.current.srcObject) {
      (videoRef.current.srcObject as MediaStream).getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
  }, []);
  
  // Camera Permission Logic
  useEffect(() => {
    if ((step !== 'scan_new_bottle' && step !== 'scan_own_bottle') || !isScanning) {
        if (videoRef.current && videoRef.current.srcObject) {
            (videoRef.current.srcObject as MediaStream).getTracks().forEach(track => track.stop());
        }
        return;
    };

    const getCameraPermission = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        toast({
            variant: 'destructive',
            title: 'Camera Not Supported',
            description: 'Your browser does not support camera access.',
        });
        setHasCameraPermission(false);
        setIsScanning(false);
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }

        // Mock scanning
        setTimeout(() => {
            toast({ title: 'QR Code Scanned!', description: 'Bottle identified successfully.' });
            setIsScanning(false);
            if (step === 'scan_new_bottle') {
              setStep('refill_new_bottle');
            } else if (step === 'scan_own_bottle') {
                setStep('refill_own_bottle');
            }
        }, 3000);

      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        setIsScanning(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this app.',
        });
      }
    };

    getCameraPermission();
    
    // Cleanup
    return () => {
        if (videoRef.current && videoRef.current.srcObject) {
          (videoRef.current.srcObject as MediaStream).getTracks().forEach(track => track.stop());
        }
    }
  }, [step, isScanning, toast]);
  

  const handleBuyBottleSelect = (bottle: { size: number; price: number }) => {
    setSelectedNewBottle(bottle);
    setStep('scan_new_bottle');
  };

  const handleProceedToPayment = () => {
    if (!selectedProduct || !selectedBrand || !selectedNewBottle) {
      toast({ variant: 'destructive', title: 'Please complete your selection.' });
      return;
    }
    setStep('payment_new_bottle');
  };

  const handleProceedToOwnBottlePayment = () => {
    if (!selectedProduct || !selectedBrand || !refillVolume) {
        toast({ variant: 'destructive', title: 'Please complete your selection.' });
        return;
      }
      setStep('payment_own_bottle');
  }

  const handleDownloadAndScan = () => {
    downloadLinkRef.current?.click();
    setStep('scan_own_bottle');
  };

  const handleConfirmPayment = () => {
    if (!user || !wallet || !selectedProduct || !selectedBrand || !selectedNewBottle) return;

    if (wallet.balance < totalNewBottlePrice) {
      toast({
        variant: 'destructive',
        title: 'Insufficient Funds',
        description: `Your balance is ₱${wallet.balance.toFixed(2)}, but you need ₱${totalNewBottlePrice.toFixed(2)}.`,
      });
      return;
    }
    
    const newTransactionData = {
        product: `${selectedNewBottle.size}ml Bottle & ${selectedProduct.name}`,
        brand: selectedBrand.name,
        volume: selectedNewBottle.size,
        price: totalNewBottlePrice,
        plasticSaved: Math.round(selectedNewBottle.size * 0.1), // Mock plastic saved
        icon: 'ShoppingBag',
    };

    setFinalTransactionDetails(newTransactionData);
    addTransaction(newTransactionData);
    
    setStep('processing_refill');
    
    // Simulate refilling progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setStep('success'), 500);
          return 100;
        }
        return prev + 20;
      });
    }, 500);
  };

  const handleConfirmOwnBottlePayment = () => {
    if (!user || !wallet || !selectedProduct || !selectedBrand || !refillVolume) return;

    if (wallet.balance < ownBottleRefillPrice) {
      toast({
        variant: 'destructive',
        title: 'Insufficient Funds',
        description: `Your balance is ₱${wallet.balance.toFixed(2)}, but you need ₱${ownBottleRefillPrice.toFixed(2)}.`,
      });
      return;
    }
    
    const newTransactionData = {
        product: selectedProduct.name,
        brand: selectedBrand.name,
        volume: refillVolume,
        price: ownBottleRefillPrice,
        plasticSaved: Math.round(refillVolume * 0.1), // Mock plastic saved
        icon: 'GlassWater',
    };

    setFinalTransactionDetails(newTransactionData);
    addTransaction(newTransactionData);
    
    setStep('processing_refill');
    
    // Simulate refilling progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setStep('success'), 500);
          return 100;
        }
        return prev + 20;
      });
    }, 500);
  };
  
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
              <Button size="lg" className="h-20 flex flex-col gap-1" onClick={() => { setIsOwnBottleFlow(true); setStep('show_user_qr')}}>
                <GlassWater className="h-6 w-6" />
                <span>Use My Own Bottle</span>
              </Button>
               <Button size="lg" variant="outline" className="h-20 flex flex-col gap-1" onClick={() => { setIsOwnBottleFlow(false); setStep('select_bottle_size')}}>
                <ShoppingBag className="h-6 w-6" />
                <span>Buy a Zerefilogy Bottle</span>
              </Button>
            </CardContent>
          </>
        );

      case 'show_user_qr':
        const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${user?.id || 'zerefilogy-user'}`;
        return (
          <>
            <CardHeader>
              <Button variant="ghost" size="sm" className="absolute top-4 left-4" onClick={resetFlow}>
                <ChevronLeft className="h-4 w-4" /> Back
              </Button>
              <div className="text-center pt-8">
                <CardTitle className="font-headline text-2xl">Your Refill QR Code</CardTitle>
                <CardDescription>
                  Download your code, then scan your bottle to proceed.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center gap-4">
              {user ? (
                <Image
                  src={qrCodeUrl}
                  alt="Your single-use QR Code"
                  width={250}
                  height={250}
                  className="rounded-lg bg-white p-2"
                />
              ) : (
                <div className="w-[250px] h-[250px] bg-muted rounded-lg flex items-center justify-center">
                  <p className="text-muted-foreground">Generating QR Code...</p>
                </div>
              )}
            </CardContent>
            <CardFooter className="flex-col gap-2">
                <Button className="w-full" onClick={handleDownloadAndScan}>
                    <Download className="mr-2 h-4 w-4" />
                    Download QR & Scan Bottle
                </Button>
                <a href={qrCodeUrl} download={`zerefilogy-qr-${user?.id}.png`} ref={downloadLinkRef} style={{ display: 'none' }} />
                <Button variant="outline" className="w-full" onClick={resetFlow}>Cancel</Button>
            </CardFooter>
          </>
        );
        
      case 'select_bottle_size':
          return (
              <>
                  <CardHeader>
                      <Button variant="ghost" size="sm" className="absolute top-4 left-4" onClick={resetFlow}>
                          <ChevronLeft className="h-4 w-4" /> Back
                      </Button>
                      <div className="text-center pt-8">
                          <CardTitle className="font-headline text-2xl">Purchase a Bottle</CardTitle>
                          <CardDescription>Select a size for your new Zerefilogy bottle.</CardDescription>
                      </div>
                  </CardHeader>
                  <CardContent className="grid gap-3">
                      {newBottleOptions.map(bottle => (
                          <Button key={bottle.size} variant="outline" className="w-full h-16 justify-between" onClick={() => handleBuyBottleSelect(bottle)}>
                              <span>{bottle.size}mL Bottle</span>
                              <span className="font-bold">₱{bottle.price.toFixed(2)}</span>
                          </Button>
                      ))}
                  </CardContent>
              </>
          );
          
      case 'scan_own_bottle':
      case 'scan_new_bottle':
          return (
            <>
                <CardHeader>
                    <Button variant="ghost" size="sm" className="absolute top-4 left-4" onClick={() => setStep(isOwnBottleFlow ? 'show_user_qr' : 'select_bottle_size')}>
                        <ChevronLeft className="h-4 w-4" /> Back
                    </Button>
                     <div className="text-center pt-8">
                        <CardTitle className="font-headline text-2xl">Scan Your Bottle</CardTitle>
                        <CardDescription>
                            {isScanning ? "Point your camera at the bottle's QR code." : "Get your bottle, then scan the QR code to proceed."}
                        </CardDescription>
                    </div>
                </CardHeader>
                <CardContent className="flex flex-col items-center gap-4">
                    {isScanning ? (
                        <div className='w-full aspect-video bg-muted rounded-md flex items-center justify-center relative'>
                            <video ref={videoRef} className="w-full aspect-video rounded-md" autoPlay muted playsInline/>
                            { hasCameraPermission === false && (
                                <Alert variant="destructive">
                                    <AlertTitle>Camera Access Required</AlertTitle>
                                    <AlertDescription>
                                        Please allow camera access to use this feature.
                                    </AlertDescription>
                                </Alert>
                            )}
                             <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-48 h-48 border-4 border-primary/50 rounded-lg animate-pulse" />
                            </div>
                        </div>
                    ) : (
                        <div className="w-full aspect-square bg-muted rounded-md flex items-center justify-center">
                            <QrCode className="h-24 w-24 text-muted-foreground" />
                        </div>
                    )}
                </CardContent>
                 <CardFooter>
                    <Button className="w-full" onClick={() => setIsScanning(true)} disabled={isScanning}>
                        <Camera className="mr-2 h-4 w-4" />
                        {isScanning ? 'Scanning...' : 'Scan Bottle QR'}
                    </Button>
                </CardFooter>
            </>
          );

        case 'refill_own_bottle':
            return (
                <>
                    <CardHeader>
                        <Button variant="ghost" size="sm" className="absolute top-4 left-4" onClick={() => { setIsScanning(false); setStep('scan_own_bottle');}}>
                            <ChevronLeft className="h-4 w-4" /> Back
                        </Button>
                        <div className="text-center pt-8">
                            <CardTitle className="font-headline text-2xl">Fill Your Bottle</CardTitle>
                            <CardDescription>
                              Choose your product and desired volume.
                            </CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Product</Label>
                                <Select onValueChange={v => {setSelectedProductId(v); setSelectedBrandId('')}} value={selectedProductId}>
                                    <SelectTrigger><SelectValue placeholder="Choose product" /></SelectTrigger>
                                    <SelectContent>
                                        {mockProducts.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>Brand</Label>
                                <Select onValueChange={setSelectedBrandId} value={selectedBrandId} disabled={!selectedProduct}>
                                    <SelectTrigger><SelectValue placeholder="Choose brand" /></SelectTrigger>
                                    <SelectContent>
                                        {selectedProduct?.brands.map(b => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label>Volume</Label>
                             <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                                {refillVolumeOptions.map(vol => (
                                    <Button key={vol} variant={refillVolume === vol ? 'default' : 'outline'} onClick={() => setRefillVolume(vol)}>
                                        {vol}mL
                                    </Button>
                                ))}
                            </div>
                        </div>
                        {ownBottleRefillPrice > 0 && (
                            <Card className="bg-muted/50">
                                <CardContent className="p-4 space-y-2">
                                    <div className="flex justify-between font-bold text-lg">
                                        <span>Total</span>
                                        <span>₱{ownBottleRefillPrice.toFixed(2)}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full" onClick={handleProceedToOwnBottlePayment} disabled={!selectedBrand || !refillVolume}>
                            Proceed to Payment
                        </Button>
                    </CardFooter>
                </>
            );

      case 'refill_new_bottle':
          return (
              <>
                  <CardHeader>
                      <Button variant="ghost" size="sm" className="absolute top-4 left-4" onClick={() => { setIsScanning(false); setStep('scan_new_bottle');}}>
                          <ChevronLeft className="h-4 w-4" /> Back
                      </Button>
                      <div className="text-center pt-8">
                          <CardTitle className="font-headline text-2xl">Fill Your New Bottle</CardTitle>
                          <CardDescription>
                            You're filling a {selectedNewBottle?.size}mL bottle. Choose your product.
                          </CardDescription>
                      </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                              <Label>Product</Label>
                              <Select onValueChange={v => {setSelectedProductId(v); setSelectedBrandId('')}} value={selectedProductId}>
                                  <SelectTrigger><SelectValue placeholder="Choose product" /></SelectTrigger>
                                  <SelectContent>
                                      {mockProducts.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                                  </SelectContent>
                              </Select>
                          </div>
                          <div className="space-y-2">
                              <Label>Brand</Label>
                              <Select onValueChange={setSelectedBrandId} value={selectedBrandId} disabled={!selectedProduct}>
                                  <SelectTrigger><SelectValue placeholder="Choose brand" /></SelectTrigger>
                                  <SelectContent>
                                      {selectedProduct?.brands.map(b => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}
                                  </SelectContent>
                              </Select>
                          </div>
                      </div>
                      {totalNewBottlePrice > 0 && selectedNewBottle && (
                          <Card className="bg-muted/50">
                              <CardContent className="p-4 space-y-2">
                                  <div className="flex justify-between text-sm">
                                      <span>Bottle ({selectedNewBottle.size}mL)</span>
                                      <span className="font-medium">₱{selectedNewBottle.price.toFixed(2)}</span>
                                  </div>
                                  <div className="flex justify-between text-sm">
                                      <span>Refill ({selectedBrand?.name || '...'})</span>
                                      <span className="font-medium">₱{buyBottleRefillPrice.toFixed(2)}</span>
                                  </div>
                                  <div className="flex justify-between font-bold text-lg border-t pt-2 mt-2">
                                      <span>Total</span>
                                      <span>₱{totalNewBottlePrice.toFixed(2)}</span>
                                  </div>
                              </CardContent>
                          </Card>
                      )}
                  </CardContent>
                  <CardFooter>
                      <Button className="w-full" onClick={handleProceedToPayment} disabled={!selectedBrand}>
                          Proceed to Payment
                      </Button>
                  </CardFooter>
              </>
          );
          
      case 'payment_own_bottle':
      case 'payment_new_bottle':
          const price = isOwnBottleFlow ? ownBottleRefillPrice : totalNewBottlePrice;
          const productDescription = isOwnBottleFlow 
            ? `${refillVolume}mL Refill`
            : `${selectedNewBottle?.size}mL Bottle + Refill`;

          return (
              <>
                  <CardHeader>
                       <div className="text-center">
                          <CardTitle className="font-headline text-2xl">Confirm Purchase</CardTitle>
                          <CardDescription>Please review and confirm your purchase details.</CardDescription>
                      </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                      <div className="p-4 border rounded-md space-y-2">
                         <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">Item</span>
                            <span className="font-bold">{productDescription}</span>
                         </div>
                         <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">Product</span>
                            <span className="font-bold">{selectedProduct?.name} ({selectedBrand?.name})</span>
                         </div>
                          <div className="flex justify-between items-center text-lg">
                            <span className="text-muted-foreground">Total Price</span>
                            <span className="font-extrabold text-primary">₱{price.toFixed(2)}</span>
                         </div>
                      </div>
                       <div className="flex items-center gap-2 p-3 bg-secondary rounded-md">
                          <Wallet className="h-5 w-5 text-primary" />
                          <div>
                            <p className="text-sm">Your Wallet Balance</p>
                            <p className="text-lg font-bold">₱{wallet?.balance.toFixed(2)}</p>
                          </div>
                      </div>
                  </CardContent>
                  <CardFooter className="grid grid-cols-2 gap-2">
                       <Button variant="outline" onClick={() => setStep(isOwnBottleFlow ? 'refill_own_bottle' : 'refill_new_bottle')}>Back</Button>
                       <Button onClick={isOwnBottleFlow ? handleConfirmOwnBottlePayment : handleConfirmPayment}>Confirm & Pay</Button>
                  </CardFooter>
              </>
          );

      case 'processing_refill':
          return (
            <>
                <CardHeader>
                    <div className="text-center">
                        <CardTitle className="font-headline text-2xl">Refilling in Progress</CardTitle>
                        <CardDescription>Please wait while we dispense your product.</CardDescription>
                    </div>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center gap-4 h-48">
                    <Wind className="h-16 w-16 text-primary animate-pulse" />
                    <Progress value={progress} className="w-full" />
                    <p className="text-sm text-muted-foreground">{progress}% Complete</p>
                </CardContent>
            </>
          );
          
      case 'success':
        return (
          <>
            <CardHeader>
                <div className="mx-auto bg-green-100 text-green-700 p-3 rounded-full mb-4">
                    <CheckCircle className="h-8 w-8" />
                </div>
                <div className="text-center">
                    <CardTitle className="font-headline text-2xl">Refill Successful!</CardTitle>
                    <CardDescription>
                        Thank you for choosing Zerefilogy. Enjoy your product!
                    </CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                 <div className="p-4 border rounded-md space-y-2 text-sm">
                     <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Product</span>
                        <span className="font-medium">{finalTransactionDetails?.product}</span>
                     </div>
                     <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Brand</span>
                        <span className="font-medium">{finalTransactionDetails?.brand}</span>
                     </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Volume</span>
                        <span className="font-medium">{finalTransactionDetails?.volume}mL</span>
                     </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Amount Paid</span>
                        <span className="font-medium">₱{finalTransactionDetails?.price.toFixed(2)}</span>
                     </div>
                 </div>
            </CardContent>
            <CardFooter>
                <Button className="w-full" onClick={resetFlow}>Done</Button>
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

    