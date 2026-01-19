// src/components/ui/textarea.tsx
import React from 'react';

export function Textarea({ value, onChange, placeholder, className }: { value: string; onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; placeholder?: string; className?: string }) {
  return (
    <textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 ${className}`}
      rows={5}
    />
  );
}
