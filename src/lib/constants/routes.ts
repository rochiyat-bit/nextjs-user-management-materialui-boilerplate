export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  USERS: '/dashboard/users',
  USER_CREATE: '/dashboard/users/create',
  USER_DETAIL: (id: string) => `/dashboard/users/${id}`,
  USER_EDIT: (id: string) => `/dashboard/users/${id}/edit`,
  PROFILE: '/dashboard/profile',
} as const;

export const PUBLIC_ROUTES = [ROUTES.LOGIN, ROUTES.REGISTER];

export const AUTH_ROUTES = [ROUTES.LOGIN, ROUTES.REGISTER];
