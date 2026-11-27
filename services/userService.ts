import api from './api';

export interface UserProfile {
  _id: string;
  name: string;
  email: string;
  role: string;
  points: number;
  skills: string[];
  attendedEvents: any[];
}

export const userService = {
  getProfile: async (): Promise<UserProfile | null> => {
    try {
      const { data } = await api.get('/users/profile');
      return data.success ? data.data : null;
    } catch (error) {
      console.error('Error fetching user profile', error);
      return null;
    }
  },

  updatePoints: async (userId: string, points: number): Promise<boolean> => {
    try {
      const { data } = await api.put('/users/points', { userId, points });
      return data.success;
    } catch (error) {
      console.error('Error updating user points', error);
      return false;
    }
  },

  getAllUsers: async (): Promise<UserProfile[]> => {
    try {
      const { data } = await api.get('/users');
      return data.success ? data.data : [];
    } catch (error) {
      console.error('Error fetching all users', error);
      return [];
    }
  },

  updateUser: async (userId: string, userData: Partial<UserProfile>): Promise<boolean> => {
    try {
      const { data } = await api.put(`/users/${userId}`, userData);
      return data.success;
    } catch (error) {
      console.error('Error updating user', error);
      return false;
    }
  },

  deleteUser: async (userId: string): Promise<boolean> => {
    try {
      const { data } = await api.delete(`/users/${userId}`);
      return data.success;
    } catch (error) {
      console.error('Error deleting user', error);
      return false;
    }
  },
};
