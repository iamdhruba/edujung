import axios from 'axios';
import type { Page, ContactForm } from './types';

const API_BASE = import.meta.env.VITE_API_BASE || '/api';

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
    if (error.response?.status === 401) {
      localStorage.removeItem('edujung_token');
      window.location.href = '/admin/login';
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

export async function loginAdmin(email: string, password: string) {
  const res = await api.post('/auth/login', { email, password });
  return res.data as { token: string; user: { email: string; role: string } };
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
