import api from './api';

export interface TeamMember {
  id?: string;
  _id?: string;
  name: string;
  role: string;
  team?: string;
  isHead?: boolean;
  year?: string;
  photoUrl?: string;
  photoPath?: string;
  linkedin?: string;
  github?: string;
  bio?: string;
  skills: string[];
  order?: number;
  isActive?: boolean;
}

export const teamService = {
  getAllTeamMembers: async (): Promise<TeamMember[]> => {
    try {
      const { data } = await api.get('/team');
      return data.map((m: any) => ({ ...m, id: m._id }));
    } catch (error) {
      console.error('Error fetching team members:', error);
      return [];
    }
  },

  getTeamMemberById: async (id: string): Promise<TeamMember | null> => {
    try {
      const { data } = await api.get(`/team/${id}`);
      return { ...data, id: data._id };
    } catch (error) {
      console.error('Error fetching team member:', error);
      return null;
    }
  },

  createTeamMember: async (memberData: FormData | Partial<TeamMember>): Promise<TeamMember> => {
    try {
      const { data } = await api.post('/team', memberData);
      return { ...data, id: data._id };
    } catch (error) {
      console.error('Error creating team member:', error);
      throw error;
    }
  },

  updateTeamMember: async (id: string, memberData: FormData | Partial<TeamMember>): Promise<TeamMember> => {
    try {
      const { data } = await api.put(`/team/${id}`, memberData);
      return { ...data, id: data._id };
    } catch (error) {
      console.error('Error updating team member:', error);
      throw error;
    }
  },

  deleteTeamMember: async (id: string): Promise<boolean> => {
    try {
      await api.delete(`/team/${id}`);
      return true;
    } catch (error) {
      console.error('Error deleting team member:', error);
      return false;
    }
  }
};
