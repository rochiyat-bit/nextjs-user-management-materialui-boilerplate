'use client';

import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { authApi } from '@/lib/api/endpoints';
import { useAuthStore } from '@/store';
import { LoginCredentials, RegisterData } from '@/types';
import { ROUTES } from '@/lib/constants/routes';

export const useAuth = () => {
  const router = useRouter();
  const { setAuth, clearAuth, user, isAuthenticated } = useAuthStore();

  const loginMutation = useMutation({
    mutationFn: (credentials: LoginCredentials) => authApi.login(credentials),
    onSuccess: (data) => {
      setAuth(data.user, data.token);
      toast.success('Login successful!');
      router.push(ROUTES.DASHBOARD);
    },
    onError: (error: any) => {
      toast.error(error.message || 'Login failed');
    },
  });

  const registerMutation = useMutation({
    mutationFn: (registerData: RegisterData) => authApi.register(registerData),
    onSuccess: (data) => {
      setAuth(data.user, data.token);
      toast.success('Registration successful!');
      router.push(ROUTES.DASHBOARD);
    },
    onError: (error: any) => {
      toast.error(error.message || 'Registration failed');
    },
  });

  const logout = () => {
    clearAuth();
    toast.success('Logged out successfully');
    router.push(ROUTES.LOGIN);
  };

  return {
    user,
    isAuthenticated,
    login: loginMutation.mutate,
    register: registerMutation.mutate,
    logout,
    isLoggingIn: loginMutation.isPending,
    isRegistering: registerMutation.isPending,
  };
};
