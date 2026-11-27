import api from './api';

export interface DashboardStats {
  events: { count: number; change: string; trend: 'up' | 'down' | 'neutral' };
  team: { count: number; change: string; trend: 'up' | 'down' | 'neutral' };
  users: { count: number; change: string; trend: 'up' | 'down' | 'neutral' };
  achievements: { count: number; change: string; trend: 'up' | 'down' | 'neutral' };
  gallery: { count: number; change: string; trend: 'up' | 'down' | 'neutral' };
}

export interface Activity {
  _id: string;
  user: string;
  userRole: string;
  action: string;
  details?: string;
  status: 'success' | 'error' | 'warning' | 'info';
  timestamp: string;
}

export const dashboardService = {
  getStats: async (): Promise<DashboardStats | null> => {
    try {
      const { data } = await api.get('/dashboard/stats');
      return data.success ? data.data : null;
    } catch (error) {
      console.error('Error fetching dashboard stats', error);
      return null;
    }
  },

  getActivities: async (): Promise<Activity[]> => {
    try {
      const { data } = await api.get('/dashboard/activities');
      return data.success ? data.data : [];
    } catch (error) {
      console.error('Error fetching activities', error);
      return [];
    }
  },

  logActivity: async (activity: Partial<Activity>): Promise<boolean> => {
    try {
      const { data } = await api.post('/dashboard/activities', activity);
      return data.success;
    } catch (error) {
      console.error('Error logging activity', error);
      return false;
    }
  }
};
