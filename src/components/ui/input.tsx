"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-11 w-full rounded-xl border border-white/40 bg-white/50 px-4 py-3 text-base text-slate-900 outline-none backdrop-blur-md transition-all duration-300 placeholder:text-slate-400 focus:border-[#b1b6f6] focus:bg-white/80 focus:outline-none focus:ring-4 focus:ring-[#b1b6f6]/20 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
