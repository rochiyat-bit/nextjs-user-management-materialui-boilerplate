import apiClient from './client';
import { API_ENDPOINTS } from '@/lib/constants/apiEndpoints';
import {
  LoginCredentials,
  RegisterData,
  AuthResponse,
  User,
  CreateUserInput,
  UpdateUserInput,
  UsersResponse,
  UserFilters,
} from '@/types';

// Auth endpoints
export const authApi = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const { data } = await apiClient.post(API_ENDPOINTS.AUTH.LOGIN, credentials);
    return data;
  },

  register: async (registerData: RegisterData): Promise<AuthResponse> => {
    const { data } = await apiClient.post(API_ENDPOINTS.AUTH.REGISTER, registerData);
    return data;
  },

  logout: async (): Promise<void> => {
    await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
  },

  getMe: async (): Promise<User> => {
    const { data } = await apiClient.get(API_ENDPOINTS.AUTH.ME);
    return data;
  },
};

// Users endpoints
export const usersApi = {
  getUsers: async (filters?: UserFilters): Promise<UsersResponse> => {
    const { data } = await apiClient.get(API_ENDPOINTS.USERS.LIST, {
      params: filters,
    });
    return data;
  },

  getUser: async (id: string): Promise<User> => {
    const { data } = await apiClient.get(API_ENDPOINTS.USERS.GET(id));
    return data;
  },

  createUser: async (userData: CreateUserInput): Promise<User> => {
    const { data } = await apiClient.post(API_ENDPOINTS.USERS.CREATE, userData);
    return data;
  },

  updateUser: async (id: string, userData: UpdateUserInput): Promise<User> => {
    const { data } = await apiClient.put(API_ENDPOINTS.USERS.UPDATE(id), userData);
    return data;
  },

  deleteUser: async (id: string): Promise<void> => {
    await apiClient.delete(API_ENDPOINTS.USERS.DELETE(id));
  },
};
