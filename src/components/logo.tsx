import { cn } from '@/lib/utils';
import Image from 'next/image';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("inline-flex items-center gap-2 text-foreground", className)}>
       <Image
        src="https://i.imgur.com/4J6n9wQ.png"
        alt="zerefilogy logo"
        width={24}
        height={24}
        className="h-6 w-6"
      />
      <h1 className="text-2xl font-headline">
        zerefilogy
      </h1>
    </div>
  );
}
