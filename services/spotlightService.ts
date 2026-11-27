import api from './api';

export interface Spotlight {
  _id?: string;
  name: string;
  role: string;
  image: string;
  achievement: string;
  month: string;
  quote?: string;
}

export const spotlightService = {
  getSpotlight: async (): Promise<Spotlight | null> => {
    try {
      const { data } = await api.get('/spotlight');
      return data.success ? data.data : null;
    } catch (error) {
      console.error('Error fetching spotlight', error);
      return null;
    }
  },
  createSpotlight: async (spotlightData: Spotlight): Promise<boolean> => {
    try {
      const { data } = await api.post('/spotlight', spotlightData);
      return data.success;
    } catch (error) {
      console.error('Error creating spotlight', error);
      return false;
    }
  },
};
