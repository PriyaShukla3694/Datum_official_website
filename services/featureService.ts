import api from './api';

export interface Feature {
  id: string;
  iconName: string;
  title: string;
  description: string;
  order: number;
}

export const featureService = {
  getAllFeatures: async (): Promise<Feature[]> => {
    try {
      const { data } = await api.get('/features');
      return data.map((f: any) => ({ ...f, id: f._id }));
    } catch (error) {
      console.error('Error fetching features', error);
      return [];
    }
  }
};
