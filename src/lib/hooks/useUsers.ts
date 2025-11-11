'use client';

import { useQuery } from '@tanstack/react-query';
import { usersApi } from '@/lib/api/endpoints';
import { UserFilters } from '@/types';

export const useUsers = (filters?: UserFilters) => {
  return useQuery({
    queryKey: ['users', filters],
    queryFn: () => usersApi.getUsers(filters),
  });
};

export const useUser = (id: string) => {
  return useQuery({
    queryKey: ['user', id],
    queryFn: () => usersApi.getUser(id),
    enabled: !!id,
  });
};
