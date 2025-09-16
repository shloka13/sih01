"use client";

export function Ripple({ className = "" }: { className?: string }) {
  return <div className={`pointer-events-none absolute inset-0 -z-10 ${className}`} />;
}