import api from './api';

export interface Achievement {
  id?: string;
  _id?: string;
  year: string;
  title: string;
  description: string;
  order?: number;
}

export const achievementService = {
  getAllAchievements: async (): Promise<Achievement[]> => {
    try {
      const { data } = await api.get('/achievements');
      return data.map((a: any) => ({ ...a, id: a._id }));
    } catch (error) {
      console.error('Error fetching achievements:', error);
      return [];
    }
  },

  getAchievementById: async (id: string): Promise<Achievement | null> => {
    try {
      const { data } = await api.get(`/achievements/${id}`);
      return { ...data, id: data._id };
    } catch (error) {
      console.error('Error fetching achievement:', error);
      return null;
    }
  },

  createAchievement: async (achievementData: Partial<Achievement>): Promise<Achievement> => {
    try {
      const { data } = await api.post('/achievements', achievementData);
      return { ...data, id: data._id };
    } catch (error) {
      console.error('Error creating achievement:', error);
      throw error;
    }
  },

  updateAchievement: async (id: string, achievementData: Partial<Achievement>): Promise<Achievement> => {
    try {
      const { data } = await api.put(`/achievements/${id}`, achievementData);
      return { ...data, id: data._id };
    } catch (error) {
      console.error('Error updating achievement:', error);
      throw error;
    }
  },

  deleteAchievement: async (id: string): Promise<boolean> => {
    try {
      await api.delete(`/achievements/${id}`);
      return true;
    } catch (error) {
      console.error('Error deleting achievement:', error);
      return false;
    }
  }
};
