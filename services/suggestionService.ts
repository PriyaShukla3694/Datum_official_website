import api from './api';

export interface Suggestion {
  name: string;
  email: string;
  suggestionType: 'Improvement' | 'Event Idea' | 'Feedback' | 'Other';
  content: string;
}

export const suggestionService = {
  createSuggestion: async (suggestionData: Suggestion): Promise<{ success: boolean; message?: string }> => {
    try {
      const { data } = await api.post('/suggestions', suggestionData);
      return { success: data.success };
    } catch (error: any) {
      console.error('Error creating suggestion', error);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Failed to submit suggestion' 
      };
    }
  },
};
