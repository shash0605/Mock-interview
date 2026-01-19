// src/components/ui/badge.tsx
import React from 'react';

export function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-block bg-pink-100 text-pink-800 text-xs font-medium px-3 py-1 rounded-full ${className}`}>
      {children}
    </span>
  );
}
