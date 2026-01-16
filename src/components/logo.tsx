import { Leaf } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      <Leaf className="h-6 w-6 text-primary" />
      <h1 className="text-2xl font-headline text-foreground">
        Zerefill
      </h1>
    </div>
  );
}
