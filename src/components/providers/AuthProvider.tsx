'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store';
import { ROUTES, PUBLIC_ROUTES } from '@/lib/constants/routes';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    const isPublicRoute = PUBLIC_ROUTES.some(route => pathname?.startsWith(route));

    // Redirect to dashboard if authenticated and on public route
    if (isAuthenticated && isPublicRoute) {
      router.push(ROUTES.DASHBOARD);
    }

    // Redirect to login if not authenticated and not on public route
    if (!isAuthenticated && !isPublicRoute && pathname !== '/') {
      router.push(ROUTES.LOGIN);
    }
  }, [isAuthenticated, pathname, router]);

  return <>{children}</>;
}
