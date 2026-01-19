import { ReactNode } from 'react';

interface BrainDumpLayoutProps {
  children: ReactNode;
}

export default function BrainDumpLayout({ children }: BrainDumpLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-pink-50 to-pink-100">
      {children}
    </div>
  );
}