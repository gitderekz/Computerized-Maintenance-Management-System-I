import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { ApiResponse } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ApiResponse<any>>) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = localStorage.getItem('refreshToken');
      
      if (refreshToken) {
        try {
          const res = await axios.post(`${API_URL}/auth/refresh-token`, { refreshToken });
          const { accessToken, refreshToken: newRefreshToken } = res.data.data;
          localStorage.setItem('accessToken', accessToken);
          localStorage.setItem('refreshToken', newRefreshToken);
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return api(originalRequest);
        } catch {
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
      } else {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    }
    
    return Promise.reject(error);
  }
);

export default api;

// Auth
export const authApi = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  refreshToken: (refreshToken: string) =>
    api.post('/auth/refresh-token', { refreshToken }),
  logout: () => api.post('/auth/logout'),
  getProfile: () => api.get('/auth/profile'),
  changePassword: (data: { currentPassword: string; newPassword: string }) =>
    api.put('/auth/change-password', data),
};

// Assets
export const assetApi = {
  getAll: (params?: any) => api.get('/assets', { params }),
  getById: (id: number) => api.get(`/assets/${id}`),
  create: (data: any) => api.post('/assets', data),
  update: (id: number, data: any) => api.put(`/assets/${id}`, data),
  delete: (id: number) => api.delete(`/assets/${id}`),
  getStats: () => api.get('/assets/stats'),
};

// Locations
export const locationApi = {
  getAll: (params?: any) => api.get('/locations', { params }),
  getById: (id: number) => api.get(`/locations/${id}`),
  create: (data: any) => api.post('/locations', data),
  update: (id: number, data: any) => api.put(`/locations/${id}`, data),
  delete: (id: number) => api.delete(`/locations/${id}`),
};

// Work Orders
export const workOrderApi = {
  getAll: (params?: any) => api.get('/work-orders', { params }),
  getById: (id: number) => api.get(`/work-orders/${id}`),
  create: (data: any) => api.post('/work-orders', data),
  update: (id: number, data: any) => api.put(`/work-orders/${id}`, data),
  delete: (id: number) => api.delete(`/work-orders/${id}`),
  updateStatus: (id: number, status: string) =>
    api.patch(`/work-orders/${id}/status`, { status }),
  addTask: (id: number, data: any) => api.post(`/work-orders/${id}/tasks`, data),
  updateTask: (id: number, taskId: number, data: any) =>
    api.put(`/work-orders/${id}/tasks/${taskId}`, data),
  deleteTask: (id: number, taskId: number) =>
    api.delete(`/work-orders/${id}/tasks/${taskId}`),
  addComment: (id: number, data: any) => api.post(`/work-orders/${id}/comments`, data),
  getStats: () => api.get('/work-orders/stats'),
};

// Maintenance Requests
export const maintenanceRequestApi = {
  getAll: (params?: any) => api.get('/maintenance-requests', { params }),
  getById: (id: number) => api.get(`/maintenance-requests/${id}`),
  create: (data: any) => api.post('/maintenance-requests', data),
  update: (id: number, data: any) => api.put(`/maintenance-requests/${id}`, data),
  delete: (id: number) => api.delete(`/maintenance-requests/${id}`),
  approve: (id: number) => api.patch(`/maintenance-requests/${id}/approve`),
  reject: (id: number, reason: string) =>
    api.patch(`/maintenance-requests/${id}/reject`, { rejectionReason: reason }),
  getStats: () => api.get('/maintenance-requests/stats'),
};

// Inventory
export const inventoryApi = {
  getAll: (params?: any) => api.get('/inventory', { params }),
  getById: (id: number) => api.get(`/inventory/${id}`),
  create: (data: any) => api.post('/inventory', data),
  update: (id: number, data: any) => api.put(`/inventory/${id}`, data),
  delete: (id: number) => api.delete(`/inventory/${id}`),
  adjustStock: (id: number, data: any) =>
    api.post(`/inventory/${id}/adjust-stock`, data),
  getTransactions: (id: number, params?: any) =>
    api.get(`/inventory/${id}/transactions`, { params }),
  getLowStock: () => api.get('/inventory/low-stock'),
  getStats: () => api.get('/inventory/stats'),
};

// Vendors
export const vendorApi = {
  getAll: (params?: any) => api.get('/vendors', { params }),
  getById: (id: number) => api.get(`/vendors/${id}`),
  create: (data: any) => api.post('/vendors', data),
  update: (id: number, data: any) => api.put(`/vendors/${id}`, data),
  delete: (id: number) => api.delete(`/vendors/${id}`),
};

// Purchase Orders
export const purchaseOrderApi = {
  getAll: (params?: any) => api.get('/purchase-orders', { params }),
  getById: (id: number) => api.get(`/purchase-orders/${id}`),
  create: (data: any) => api.post('/purchase-orders', data),
  update: (id: number, data: any) => api.put(`/purchase-orders/${id}`, data),
  delete: (id: number) => api.delete(`/purchase-orders/${id}`),
  submit: (id: number) => api.patch(`/purchase-orders/${id}/submit`),
  approve: (id: number) => api.patch(`/purchase-orders/${id}/approve`),
  receive: (id: number) => api.patch(`/purchase-orders/${id}/receive`),
};

// Preventive Schedules
export const preventiveScheduleApi = {
  getAll: (params?: any) => api.get('/preventive-schedules', { params }),
  getById: (id: number) => api.get(`/preventive-schedules/${id}`),
  create: (data: any) => api.post('/preventive-schedules', data),
  update: (id: number, data: any) => api.put(`/preventive-schedules/${id}`, data),
  delete: (id: number) => api.delete(`/preventive-schedules/${id}`),
  getDue: () => api.get('/preventive-schedules/due'),
};

// Inspections
export const inspectionApi = {
  getAll: (params?: any) => api.get('/inspections', { params }),
  getById: (id: number) => api.get(`/inspections/${id}`),
  create: (data: any) => api.post('/inspections', data),
  update: (id: number, data: any) => api.put(`/inspections/${id}`, data),
  delete: (id: number) => api.delete(`/inspections/${id}`),
  addResult: (id: number, data: any) => api.post(`/inspections/${id}/results`, data),
  complete: (id: number, data: any) => api.patch(`/inspections/${id}/complete`, data),
};

// Users
export const userApi = {
  getAll: (params?: any) => api.get('/users', { params }),
  getById: (id: number) => api.get(`/users/${id}`),
  create: (data: any) => api.post('/users', data),
  update: (id: number, data: any) => api.put(`/users/${id}`, data),
  delete: (id: number) => api.delete(`/users/${id}`),
};

// Roles
export const roleApi = {
  getAll: () => api.get('/roles'),
  getById: (id: number) => api.get(`/roles/${id}`),
  create: (data: any) => api.post('/roles', data),
  update: (id: number, data: any) => api.put(`/roles/${id}`, data),
  delete: (id: number) => api.delete(`/roles/${id}`),
};

// Dashboard
export const dashboardApi = {
  getSummary: () => api.get('/dashboard/summary'),
};

// Notifications
export const notificationApi = {
  getAll: (params?: any) => api.get('/notifications', { params }),
  markAsRead: (id: number) => api.patch(`/notifications/${id}/read`),
  markAllAsRead: () => api.patch('/notifications/read-all'),
};
