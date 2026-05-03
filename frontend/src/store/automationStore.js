import { create } from 'zustand';
import api from '../services/api';

export const useAutomationStore = create((set, get) => ({
  followups: [],
  isLoading: false,
  isHandlingObjection: false,
  error: null,
  objectionStrategy: null,

  fetchFollowups: async (dealId) => {
    set({ isLoading: true, error: null });
    try {
      const res = await api.get(`/followups/${dealId}`);
      set({ followups: res.data.data, isLoading: false });
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to fetch followups', isLoading: false });
    }
  },

  scheduleFollowup: async (dealId, type, scheduledAt, content) => {
    set({ isLoading: true, error: null });
    try {
      const res = await api.post('/followups', { dealId, type, scheduledAt, content });
      set({ followups: [...get().followups, res.data.data], isLoading: false });
      return true;
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to schedule followup', isLoading: false });
      return false;
    }
  },

  handleObjection: async (dealId, objection) => {
    set({ isHandlingObjection: true, error: null, objectionStrategy: null });
    try {
      const res = await api.post('/objections/handle', { dealId, objection });
      set({ objectionStrategy: res.data.data, isHandlingObjection: false });
      return res.data.data;
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to handle objection', isHandlingObjection: false });
      return null;
    }
  }
}));
