import api from './api';

export interface PlacedSenior {
  id: string;
  name: string;
  company: string;
  image: string;
  order: number;
}

export const placedSeniorService = {
  getAllPlacedSeniors: async (): Promise<PlacedSenior[]> => {
    try {
      const { data } = await api.get('/placed-seniors');
      return data.map((s: any) => ({ ...s, id: s._id }));
    } catch (error) {
      console.error('Error fetching placed seniors', error);
      return [];
    }
  }
};
