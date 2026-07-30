"use client";

import { cn } from "@/lib/utils";
import React from "react";

interface AnimatedGradientTextProps {
  children: React.ReactNode;
  className?: string;
}

export function AnimatedGradientText({
  children,
  className,
}: AnimatedGradientTextProps) {
  return (
    <span
      className={cn(
        "inline-flex animate-shimmer bg-[length:200%_auto] bg-clip-text text-transparent",
        "bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400",
        className
      )}
    >
      {children}
    </span>
  );
}
