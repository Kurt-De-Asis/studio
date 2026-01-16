import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function AdminInventoryPage() {
    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Inventory Management</h1>
                <p className="text-muted-foreground">Monitor and manage product stock levels.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Inventory</CardTitle>
                    <CardDescription>Feature coming soon.</CardDescription>
                </CardHeader>
            </Card>
        </div>
    )
}
