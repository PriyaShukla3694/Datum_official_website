import api from './api';

export interface Video {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  accent: string;
  tag: string;
  order: number;
}

export const videoService = {
  getAllVideos: async (): Promise<Video[]> => {
    try {
      const { data } = await api.get('/videos');
      return data.map((v: any) => ({ ...v, id: v._id }));
    } catch (error) {
      console.error('Error fetching videos', error);
      return [];
    }
  }
};
