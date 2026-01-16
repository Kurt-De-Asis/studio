import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function AdminSalesPage() {
    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Sales Analytics</h1>
                <p className="text-muted-foreground">Track sales performance and trends.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Sales</CardTitle>
                    <CardDescription>Feature coming soon.</CardDescription>
                </CardHeader>
            </Card>
        </div>
    )
}
