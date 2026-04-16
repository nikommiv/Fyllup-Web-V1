"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const liquidbuttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-[color,box-shadow,transform] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary-hover hover:scale-105 duration-300 text-white shadow-sm",
      },
      size: {
        default: "h-9 px-4 py-2",
        xl: "h-12 rounded-md px-8",
        xxl: "h-14 rounded-md px-10 text-base",
      },
    },
    defaultVariants: { variant: "default", size: "xxl" },
  }
);

export function LiquidButton({
  className,
  variant,
  size,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof liquidbuttonVariants> & { asChild?: boolean }) {
  const classNames = cn(
    "relative",
    liquidbuttonVariants({ variant, size, className })
  );

  if (asChild) {
    return (
      <Slot
        data-slot="button"
        className={classNames}
        {...(props as React.ComponentProps<typeof Slot>)}
      >
        {children}
      </Slot>
    );
  }

  return (
    <button
      data-slot="button"
      className={classNames}
      {...props}
    >
      <div
        className="absolute left-0 top-0 z-0 h-full w-full rounded-md transition-all"
        style={{
          boxShadow:
            "0 0 6px rgba(177,182,246,0.2), 0 2px 8px rgba(177,182,246,0.15), inset 0 1px 0 rgba(255,255,255,0.5)",
        }}
      />
      <span className="relative z-10">{children}</span>
    </button>
  );
}
