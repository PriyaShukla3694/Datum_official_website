import { Event } from '../types';
import api from './api';

export type { Event };

export const eventService = {
  getAllEvents: async (): Promise<Event[]> => {
    try {
      const { data } = await api.get('/events');
      
      // Map MongoDB _id to id and imagePath to imageUrl for frontend compatibility
      const baseURL = api.defaults.baseURL?.replace('/api', '') || 'http://localhost:8080';
      return data.map((event: any) => ({
        ...event,
        id: event._id,
        imageUrl: event.imageUrl || (event.imagePath ? `${baseURL}${event.imagePath}` : ""),
      }));
    } catch (error) {
      console.error('Error fetching events', error);
      return [];
    }
  },
  getEventById: async (id: string): Promise<Event | null> => {
    try {
      const { data } = await api.get(`/events/${id}`);
      const baseURL = api.defaults.baseURL?.replace('/api', '') || 'http://localhost:8080';
      return { 
        ...data, 
        id: data._id,
        imageUrl: data.imageUrl || (data.imagePath ? `${baseURL}${data.imagePath}` : "")
      };
    } catch (error) {
      console.error('Error fetching event by id', error);
      return null;
    }
  },

  createEvent: async (eventData: any | FormData): Promise<Event> => {
    try {
      // Because we may send FormData (for images), api handles it if we don't force Content-Type.
      // Axios automatically sets multipart/form-data when passing FormData object.
      const { data } = await api.post('/events', eventData);
      return { ...data, id: data._id };
    } catch (error) {
      console.error('Error creating event', error);
      throw error;
    }
  },

  updateEvent: async (id: string, eventData: any | FormData): Promise<Event | null> => {
    try {
      const { data } = await api.put(`/events/${id}`, eventData);
      return { ...data, id: data._id };
    } catch (error) {
      console.error('Error updating event', error);
      return null;
    }
  },

  deleteEvent: async (id: string): Promise<boolean> => {
    try {
      await api.delete(`/events/${id}`);
      return true;
    } catch (error) {
      console.error('Error deleting event', error);
      return false;
    }
  },

  getEventsByCategory: async (category: Event['category']): Promise<Event[]> => {
    try {
      const { data } = await api.get('/events');
      const baseURL = api.defaults.baseURL?.replace('/api', '') || 'http://localhost:8080';
      const filtered = data.filter((e: any) => e.category === category);
      return filtered.map((e: any) => ({ 
        ...e, 
        id: e._id,
        imageUrl: e.imageUrl || (e.imagePath ? `${baseURL}${e.imagePath}` : "")
      }));
    } catch (error) {
      console.error('Error filtering events', error);
      return [];
    }
  }
};