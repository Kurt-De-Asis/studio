'use client';

import { StatCard } from "@/components/dashboard/stat-card";
import { SustainabilityChart } from "@/components/dashboard/sustainability-chart";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChartContainer } from "@/components/ui/chart";
import { mockSustainabilityData, mockUser } from "@/lib/data";
import { Recycle, Trash2, Droplets } from "lucide-react";
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useAuth } from "@/hooks/use-auth";

export default function SustainabilityPage() {
    const { user } = useAuth();
    const isMockUser = user?.id === mockUser.id;
    const sustainabilityData = isMockUser ? mockSustainabilityData : { totalMlRefilled: 0, totalPlasticSavedGrams: 0, monthlyRefills: [] };
    const totalSessions = isMockUser ? mockSustainabilityData.monthlyRefills.length * 5 : 0;

    const formatNumber = (num: number) => new Intl.NumberFormat('en-US').format(num);
    const bannerImage = PlaceHolderImages.find(img => img.id === 'sustainability-banner');

    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Your Eco Impact</h1>
                <p className="text-muted-foreground">See the difference you&apos;re making.</p>
            </div>
            
            {bannerImage && (
                <div className="relative w-full h-48 rounded-lg overflow-hidden">
                    <Image 
                        src={bannerImage.imageUrl} 
                        alt={bannerImage.description} 
                        fill 
                        style={{objectFit: 'cover'}}
                        data-ai-hint={bannerImage.imageHint}
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <h2 className="text-4xl font-bold text-white font-headline">Thank You for Being Green!</h2>
                    </div>
                </div>
            )}
            
            <div className="grid gap-4 md:grid-cols-3">
                <StatCard 
                    title="Total Refill Volume" 
                    value={`${formatNumber(sustainabilityData.totalMlRefilled)} mL`} 
                    icon={Droplets}
                    description="Equivalent to dozens of small bottles."
                />
                 <StatCard 
                    title="Plastic Waste Reduced" 
                    value={`${formatNumber(sustainabilityData.totalPlasticSavedGrams)} g`} 
                    icon={Trash2}
                    description="You've kept this much plastic out of landfills."
                />
                 <StatCard 
                    title="Total Refill Sessions" 
                    value={formatNumber(totalSessions)}
                    icon={Recycle}
                    description="Every session counts!"
                />
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Your Refill Journey</CardTitle>
                    <CardDescription>A visual look at your monthly refill volumes.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={{
                        refills: { label: 'Refills', color: 'hsl(var(--primary))' },
                    }}>
                        <SustainabilityChart data={sustainabilityData.monthlyRefills} />
                    </ChartContainer>
                </CardContent>
            </Card>
        </div>
    )
}
