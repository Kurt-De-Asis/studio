import { cn } from '@/lib/utils';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Logo({ className }: { className?: string }) {
  const logoImage = PlaceHolderImages.find(img => img.id === 'app-logo');

  return (
    <div className={cn("inline-flex items-center gap-2 text-foreground", className)}>
       {logoImage ? (
        <Image
          src={logoImage.imageUrl}
          alt={logoImage.description}
          width={24}
          height={24}
          className="h-6 w-6 rounded-full"
          data-ai-hint={logoImage.imageHint}
        />
      ) : (
        // Fallback if image is not found
        <div className="h-6 w-6 rounded-full bg-muted" />
      )}
      <h1 className="text-2xl font-headline">
        zerefilogy
      </h1>
    </div>
  );
}
