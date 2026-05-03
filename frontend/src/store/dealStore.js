import { create } from 'zustand';
import api from '../services/api';

export const useDealStore = create((set, get) => ({
  deals: [],
  currentDeal: null,
  conversations: [],
  isLoading: false,
  isAnalyzing: false,
  error: null,

  fetchDeals: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await api.get('/deals');
      set({ deals: res.data.data, isLoading: false });
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to fetch deals', isLoading: false });
    }
  },

  createDeal: async (dealData) => {
    set({ isLoading: true, error: null });
    try {
      const res = await api.post('/deals', dealData);
      set({ deals: [res.data.data, ...get().deals], isLoading: false });
      return res.data.data;
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to create deal', isLoading: false });
      return null;
    }
  },

  fetchConversations: async (dealId) => {
    set({ isLoading: true });
    try {
      const res = await api.get(`/conversations/${dealId}`);
      set({ conversations: res.data.data, isLoading: false });
    } catch (error) {
      set({ error: 'Failed to fetch conversations', isLoading: false });
    }
  },

  analyzeConversation: async (dealId, rawText, source = 'transcript') => {
    set({ isAnalyzing: true, error: null });
    try {
      const res = await api.post('/conversations/analyze', { dealId, source, rawText });
      const { conversation, updatedDeal } = res.data.data;
      
      // Update conversations list
      set({ conversations: [conversation, ...get().conversations] });
      
      // Update deal in the list
      const updatedDeals = get().deals.map(d => d._id === updatedDeal._id ? updatedDeal : d);
      set({ deals: updatedDeals, currentDeal: updatedDeal, isAnalyzing: false });
      
      return conversation;
    } catch (error) {
      set({ error: error.response?.data?.message || 'AI Analysis failed', isAnalyzing: false });
      return null;
    }
  }
}));
