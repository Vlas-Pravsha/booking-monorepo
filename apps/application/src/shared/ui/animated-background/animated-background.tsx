"use client";

import * as React from "react";

import { cn } from "@/shared/lib/utils";

export function AnimatedBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="bg-primary/10 absolute top-0 left-1/4 h-96 w-96 animate-pulse rounded-full blur-3xl" />
      <div className="bg-primary/8 absolute right-1/4 bottom-0 h-96 w-96 animate-pulse rounded-full blur-3xl delay-1000" />
      <div className="bg-primary/5 absolute top-1/2 left-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full blur-3xl delay-500" />
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.03]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="grid"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  );
}

interface FloatingElementProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function FloatingElement({
  children,
  className,
  delay = 0,
}: FloatingElementProps) {
  return (
    <div
      className={cn("animate-float absolute opacity-60", className)}
      style={{
        animationDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export function DefaultFloatingElements() {
  return (
    <>
      <FloatingElement className="top-20 left-[5%] h-16 w-16" delay={0}>
        <div className="bg-primary/20 border-primary/10 h-16 w-16 rotate-12 rounded-2xl border backdrop-blur-sm" />
      </FloatingElement>
      <FloatingElement className="top-40 right-[10%] h-12 w-12" delay={500}>
        <div className="bg-primary/15 border-primary/10 h-12 w-12 -rotate-12 rounded-full border backdrop-blur-sm" />
      </FloatingElement>
      <FloatingElement className="bottom-40 left-[15%] h-20 w-20" delay={1000}>
        <div className="bg-primary/10 border-primary/10 h-20 w-20 rotate-45 rounded-2xl border backdrop-blur-sm" />
      </FloatingElement>
      <FloatingElement className="right-[5%] bottom-20 h-14 w-14" delay={1500}>
        <div className="bg-primary/15 border-primary/10 h-14 w-14 rotate-12 rounded-full border backdrop-blur-sm" />
      </FloatingElement>
    </>
  );
}
