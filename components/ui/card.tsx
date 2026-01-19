// src/components/ui/card.tsx
import React from 'react';

export function Card({ children, className }: { children: React.ReactNode, className?: string }) {
  return <div className={`rounded-xl border p-4 shadow ${className}`}>{children}</div>;
}

export function CardContent({ children }: { children: React.ReactNode }) {
  return <div className="p-2">{children}</div>;
}
