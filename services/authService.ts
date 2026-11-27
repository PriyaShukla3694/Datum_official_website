import api from './api';

export interface AdminUser {
  _id: string;
  email: string;
  name: string;
  role: string;
  permissions: string[];
}

export const authService = {
  login: async (email: string, password: string): Promise<AdminUser | null> => {
    try {
      const { data } = await api.post('/auth/login', { email, password });
      
      if (data.token) {
        localStorage.setItem('admin_token', data.token);
        localStorage.setItem('admin_user', JSON.stringify(data));
        return data;
      }
      return null;
    } catch (error) {
      console.error('Login error', error);
      throw new Error('Invalid credentials or server error');
    }
  },

  logout: async (): Promise<void> => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
  },

  isAuthenticated: (): boolean => {
    const token = localStorage.getItem('admin_token');
    return !!token;
  },

  getCurrentUser: (): AdminUser | null => {
    const userStr = localStorage.getItem('admin_user');
    if (userStr) {
      return JSON.parse(userStr);
    }
    return null;
  },

  hasPermission: (permission: string): boolean => {
    const user = authService.getCurrentUser();
    if (!user) return false;
    return user.permissions.includes(permission);
  }
};