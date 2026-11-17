import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-bold transition-[transform,box-shadow,background-color,border-color] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-neon hover:-translate-y-0.5 hover:scale-[1.03] hover:bg-primary-bright",
        primary:
          "bg-primary text-primary-foreground shadow-neon hover:-translate-y-0.5 hover:scale-[1.03] hover:bg-primary-bright",
        outline:
          "border border-border-strong bg-surface text-foreground backdrop-blur-xl hover:-translate-y-0.5 hover:border-primary hover:bg-accent",
        ghost: "text-muted-foreground hover:bg-accent hover:text-foreground",
        icon: "size-11 rounded-full border border-border-strong bg-surface p-0 text-foreground backdrop-blur-xl hover:border-primary hover:text-primary-bright hover:shadow-neon",
      },
      size: { default: "h-11", sm: "h-9 px-4 text-xs", lg: "h-12 px-7", icon: "size-11 p-0" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant, size, asChild, ...props },
  ref,
) {
  const Comp = asChild ? Slot : "button";
  return <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
});
