import api from './api';

export interface Project {
  _id?: string;
  title: string;
  description: string;
  image: string;
  githubUrl?: string;
  demoUrl?: string;
  tags: string[];
  author: string;
  featured: boolean;
}

export const projectService = {
  getAllProjects: async (): Promise<Project[]> => {
    try {
      const { data } = await api.get('/projects');
      return data.success ? data.data : [];
    } catch (error) {
      console.error('Error fetching projects', error);
      return [];
    }
  },
};
