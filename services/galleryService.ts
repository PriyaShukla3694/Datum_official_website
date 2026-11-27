import api from './api';

export interface GalleryImage {
  id: string; // mapped from _id
  url: string;
  imagePath?: string;
  title: string;
  category: string;
  description?: string;
  uploadDate: string; // mapped from createdAt
  tags: string[];
  uploadedBy: any; // User object ref
  isFeatured: boolean;
}

export const galleryService = {
  getAllImages: async (): Promise<GalleryImage[]> => {
    try {
      const { data } = await api.get('/gallery');
      return data.map((img: any) => ({
        ...img,
        id: img._id,
        uploadDate: img.createdAt,
      }));
    } catch (error) {
      console.error('Error fetching gallery', error);
      return [];
    }
  },

  getImagesByCategory: async (category: string): Promise<GalleryImage[]> => {
    try {
      const { data } = await api.get(`/gallery?category=${category}`);
      return data.map((img: any) => ({
        ...img,
        id: img._id,
        uploadDate: img.createdAt,
      }));
    } catch (error) {
      console.error('Error filtering gallery', error);
      return [];
    }
  },

  searchImages: async (query: string): Promise<GalleryImage[]> => {
    try {
      const { data } = await api.get(`/gallery?keyword=${query}`);
      return data.map((img: any) => ({
        ...img,
        id: img._id,
        uploadDate: img.createdAt,
      }));
    } catch (error) {
      console.error('Error searching gallery', error);
      return [];
    }
  },

  uploadImage: async (imageData: FormData | any): Promise<GalleryImage> => {
    try {
      const { data } = await api.post('/gallery', imageData);
      return {
        ...data,
        id: data._id,
        uploadDate: data.createdAt,
      };
    } catch (error) {
      console.error('Error uploading image', error);
      throw error;
    }
  },

  deleteImage: async (id: string): Promise<boolean> => {
    try {
      await api.delete(`/gallery/${id}`);
      return true;
    } catch (error) {
      console.error('Error deleting gallery image', error);
      return false;
    }
  },

  getImageById: async (id: string): Promise<GalleryImage | null> => {
    try {
      const { data } = await api.get(`/gallery/${id}`);
      return {
        ...data,
        id: data._id,
        uploadDate: data.createdAt,
      };
    } catch (error) {
      console.error('Error fetching gallery image', error);
      return null;
    }
  },

  getCategories: async (): Promise<string[]> => {
    try {
      const { data } = await api.get('/gallery/categories');
      return data;
    } catch (error) {
      console.error('Error fetching categories', error);
      return [];
    }
  }
};