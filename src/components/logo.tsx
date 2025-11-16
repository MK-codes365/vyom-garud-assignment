import { cn } from '@/lib/utils'
import Image from 'next/image'

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center", className)}>
      <Image
        src="/vyomgarud-logo.svg"
        alt="VyomGarud logo"
        width={40}
        height={40}
        className="h-10 w-10"
      />
    </div>
  );
}
