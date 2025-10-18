'use client';

import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { isConnected } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isConnected) {
      router.push('/markets');
    }
  }, [isConnected, router]);

  if (!isConnected) {
    return <div className="container mx-auto px-4 py-8">Connecting wallet...</div>;
  }

  return <>{children}</>;
}