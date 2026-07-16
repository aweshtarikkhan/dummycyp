import { cn } from "@/lib/cn";

interface CardProps {
  className?: string;
  hover?: boolean;
  children: React.ReactNode;
}

export default function Card({ className, hover = false, children }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card border border-neutral-200 bg-white shadow-[var(--shadow-card)]",
        hover && "transition-shadow duration-200 hover:shadow-[var(--shadow-card-hover)]",
        className
      )}
    >
      {children}
    </div>
  );
}
