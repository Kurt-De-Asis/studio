import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { QrCode } from "lucide-react";

function FakeQrCode() {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <rect width="100" height="100" fill="hsl(var(--background))" />
      <g fill="hsl(var(--foreground))">
        {[...Array(9)].map((_, i) =>
          [...Array(9)].map((_, j) =>
            Math.random() > 0.6 ? (
              <rect
                key={`${i}-${j}`}
                x={10 + i * 8}
                y={10 + j * 8}
                width="8"
                height="8"
              />
            ) : null
          )
        )}
      </g>
       {/* Finder patterns */}
      <g fill="hsl(var(--primary))">
        <rect x="18" y="18" width="24" height="24" />
        <rect x="58" y="18" width="24" height="24" />
        <rect x="18" y="58" width="24" height="24" />
      </g>
      <g fill="hsl(var(--background))">
        <rect x="22" y="22" width="16" height="16" />
        <rect x="62" y="22" width="16" height="16" />
        <rect x="22" y="62" width="16" height="16" />
      </g>
    </svg>
  );
}

export default function RefillPage() {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="mx-auto bg-primary/20 text-primary p-3 rounded-full mb-4">
            <QrCode className="h-8 w-8" />
          </div>
          <CardTitle className="font-headline text-3xl">Ready to Refill?</CardTitle>
          <CardDescription>
            Scan this QR code at any zerefilogy station to start.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="aspect-square w-full max-w-xs mx-auto p-4 border rounded-lg bg-card shadow-inner">
            <FakeQrCode />
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            This code is single-use and will expire in 5 minutes.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
