import { StatCard } from "@/components/dashboard/stat-card";
import { Wallet, Heart, Recycle, BarChart } from "lucide-react";
import { mockWallet, mockSustainabilityData } from "@/lib/data";
import { RecentTransactions } from "@/components/dashboard/recent-transactions";
import { PromoSuggestions } from "@/components/dashboard/promo-suggestions";
import { SustainabilityChart } from "@/components/dashboard/sustainability-chart";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChartContainer } from "@/components/ui/chart";

export default function DashboardPage() {
  const formatNumber = (num: number) => new Intl.NumberFormat('en-US').format(num);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, here&apos;s your eco-summary!</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Wallet Balance"
          value={`₱${mockWallet.balance.toFixed(2)}`}
          icon={Wallet}
          description="Your available funds"
        />
        <StatCard
          title="Loyalty Points"
          value={formatNumber(mockWallet.loyaltyPoints)}
          icon={Heart}
          description="Earn points on every refill"
        />
        <StatCard
          title="Total Refilled"
          value={`${formatNumber(mockSustainabilityData.totalMlRefilled)} mL`}
          icon={Recycle}
          description="Your total refill volume"
        />
        <StatCard
          title="Plastic Saved"
          value={`${formatNumber(mockSustainabilityData.totalPlasticSavedGrams)} g`}
          icon={BarChart}
          description="Estimated plastic waste reduced"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Refill Volume</CardTitle>
              <CardDescription>Your refill activity over the past months.</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={{
                refills: { label: 'Refills', color: 'hsl(var(--primary))' },
              }}>
                <SustainabilityChart />
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-6">
          <PromoSuggestions />
          <RecentTransactions />
        </div>
      </div>
    </div>
  );
}
