// src/components/ui/button.tsx
import React from 'react';

export function Button({ children, onClick, className }: { children: React.ReactNode; onClick?: () => void; className?: string }) {
  return (
    <button
      onClick={onClick}
      className={`bg-pink-600 hover:bg-pink-700 text-white font-semibold py-2 px-4 rounded-xl transition ${className}`}
    >
      {children}
    </button>
  );
}
