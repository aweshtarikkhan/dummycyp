import { cn } from "@/lib/cn";

type Variant = "default" | "primary" | "success" | "warning" | "danger" | "outline";

interface BadgeProps {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}

const variantClasses: Record<Variant, string> = {
  default: "bg-neutral-100 text-neutral-700",
  primary: "bg-brand-100 text-brand-800",
  success: "bg-success-100 text-success-600",
  warning: "bg-accent-50 text-amber-700",
  danger: "bg-danger-100 text-danger-600",
  outline: "border border-neutral-300 text-neutral-700",
};

export default function Badge({ variant = "default", className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
