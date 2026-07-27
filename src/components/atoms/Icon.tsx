import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface IconProps {
  icon: LucideIcon;
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
}

const sizes = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
};

export function Icon({ icon: LucideIconComponent, size = "md", className, label }: IconProps) {
  return (
    <LucideIconComponent
      aria-hidden={label ? undefined : true}
      aria-label={label}
      className={cn(sizes[size], className)}
    />
  );
}
