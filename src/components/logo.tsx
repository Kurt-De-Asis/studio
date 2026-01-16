import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("inline-flex items-center gap-2 text-foreground", className)}>
       <svg
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6"
        fill="none"
      >
        <path d="M58.5,9.2c-12.9-3.8-26.9-1.2-37.5,7.7c-10.6,8.9-17.4,22.3-17,36.6c0.4,14.3,8,27.5,19.5,35.2L58.5,9.2z" fill="#73B05A"/>
        <path d="M58.5,9.2l-0.2,80.3c13.3-8.1,22.5-22.3,22.2-37.8c-0.3-15.5-8.5-29.6-20.2-38.3C59.6,9.8,59,9.4,58.5,9.2z" fill="#94C676"/>
        <path d="M58.4,49.9l19.2-11.1v22.2L58.4,72.1V49.9z" fill="#fff"/>
      </svg>
      <h1 className="text-2xl font-headline">
        zerefilogy
      </h1>
    </div>
  );
}
