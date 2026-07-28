import axios from 'axios';
import type { Page, ContactForm } from './types';

const API_BASE = import.meta.env.VITE_API_BASE || '/api';

export type UserRole = 'user' | 'admin' | 'superadmin';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface UserRecord extends AuthUser {
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('edujung_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const requestUrl = String(error.config?.url || '');
    const isPublicAuthRequest =
      requestUrl.includes('/auth/login') ||
      requestUrl.includes('/auth/signup') ||
      requestUrl.includes('/auth/forgot-password') ||
      requestUrl.includes('/auth/reset-password');

    if (
      error.response?.status === 401 &&
      !isPublicAuthRequest &&
      localStorage.getItem('edujung_token')
    ) {
      localStorage.removeItem('edujung_token');
      localStorage.removeItem('edujung_user');
      window.dispatchEvent(new Event('edujung:unauthorized'));
    }
    return Promise.reject(error);
  }
);

export async function getPages(): Promise<Page[]> {
  const res = await api.get('/pages');
  return res.data;
}

export async function getPage(slug: string): Promise<Page> {
  const res = await api.get(`/pages/${slug}`);
  return res.data;
}

export async function savePage(id: string, page: Partial<Page>): Promise<Page> {
  const res = await api.put(`/pages/${id}`, page);
  return res.data;
}

export async function createPage(page: Partial<Page>): Promise<Page> {
  const res = await api.post('/pages', page);
  return res.data;
}

export async function deletePage(id: string): Promise<void> {
  await api.delete(`/pages/${id}`);
}

export async function loginAccount(email: string, password: string) {
  const res = await api.post('/auth/login', { email, password });
  return res.data as { token: string; user: AuthUser };
}

export async function signupAccount(
  name: string,
  email: string,
  password: string
) {
  const res = await api.post('/auth/signup', { name, email, password });
  return res.data as { token: string; user: AuthUser };
}

export async function getCurrentUser(): Promise<AuthUser> {
  const res = await api.get('/auth/me');
  return (res.data as { user: AuthUser }).user;
}

export async function requestPasswordReset(email: string): Promise<string> {
  const res = await api.post('/auth/forgot-password', { email });
  return (res.data as { message: string }).message;
}

export async function resetPassword(
  token: string,
  password: string
): Promise<string> {
  const res = await api.post('/auth/reset-password', { token, password });
  return (res.data as { message: string }).message;
}

export async function getUsers(): Promise<UserRecord[]> {
  const res = await api.get('/users');
  return res.data as UserRecord[];
}

export async function updateUserRole(
  id: string,
  role: UserRole
): Promise<UserRecord> {
  const res = await api.patch(`/users/${id}/role`, { role });
  return res.data as UserRecord;
}

export async function submitContact(data: ContactForm) {
  const res = await api.post('/contact', data);
  return res.data;
}

export async function uploadImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append('image', file);
  const res = await api.post('/uploads', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data.url as string;
}

export default api;
