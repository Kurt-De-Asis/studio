import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("inline-flex items-center gap-2 text-foreground", className)}>
       <svg
        viewBox="0 0 149 149"
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6"
        fill="none"
      >
        <path
          fill="#94C676"
          d="M123.53 43.76c-1.5-16.3-12.01-30.8-26.6-36.93C81.53 1.34 62.46-2.19 44.83 3.16 27.2 8.5 12.8 22.14 4.04 39.53c-8.77 17.4-8.5 37.93.81 55.15 9.3 17.23 25.1 30.12 43.33 34.87 18.23 4.75 37.96.67 53.95-10.29 15.98-10.96 26.5-28.18 28.52-47.53 2.01-19.35-4.2-38.37-17.12-51.97z"
        ></path>
        <path
          fill="#73B05A"
          d="M123.53 43.76c-1.5-16.3-12.01-30.8-26.6-36.93-1.67-.7-3.36-1.34-5.06-1.92v67.24c13.38-10.5 22.84-25.5 25.9-42.39h-26.11L123.53 43.76z"
        ></path>
        <path
          fill="#fff"
          d="m84.78 86.85-26.4 15.24v-11.4l20.08-11.54-20.08-11.54v-11.4l26.4 15.24-13.2 7.62 13.2 7.82z"
        ></path>
      </svg>
      <h1 className="text-2xl font-headline">
        zerefilogy
      </h1>
    </div>
  );
}
