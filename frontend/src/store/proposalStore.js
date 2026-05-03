import { create } from 'zustand';
import api from '../services/api';

export const useProposalStore = create((set, get) => ({
  proposals: [],
  isLoading: false,
  isGenerating: false,
  error: null,

  fetchProposals: async (dealId) => {
    set({ isLoading: true, error: null });
    try {
      const res = await api.get(`/proposals/${dealId}`);
      set({ proposals: res.data.data, isLoading: false });
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to fetch proposals', isLoading: false });
    }
  },

  generateProposal: async (dealId) => {
    set({ isGenerating: true, error: null });
    try {
      const res = await api.post('/proposals/generate', { dealId });
      set({ proposals: [res.data.data, ...get().proposals], isGenerating: false });
      return res.data.data;
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to generate proposal', isGenerating: false });
      return null;
    }
  }
}));
