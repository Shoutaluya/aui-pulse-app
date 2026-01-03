'use client';

import { useEffect, useState } from 'react';

// This provider is a necessary workaround to ensure that the zustand store,
// which is persisted to localStorage, only hydrates on the client side.
// This prevents hydration mismatch errors in Next.js between server and client renders.
export function EnergyProvider({ children }: { children: React.ReactNode }) {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  return <>{isHydrated ? children : null}</>;
}
