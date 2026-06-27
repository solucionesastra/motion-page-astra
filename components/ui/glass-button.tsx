import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const glassButtonVariants = cva(
  "inline-flex items-center justify-center rounded-full font-medium transition-[transform,box-shadow] duration-200 ease-out border border-white/10 bg-white/10 backdrop-blur-xl text-white hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa] disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
  {
    variants: {
      size: {
        default: "h-11 px-6 text-sm",
        lg: "h-14 px-9 text-base",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);

export interface GlassButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof glassButtonVariants> {}

export const GlassButton = React.forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ className, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(glassButtonVariants({ size }), className)}
        style={{ boxShadow: "0 0 40px -10px rgba(167,139,250,0.45)" }}
        {...props}
      />
    );
  }
);
GlassButton.displayName = "GlassButton";
