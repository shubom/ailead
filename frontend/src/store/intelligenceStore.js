import { create } from 'zustand';
import api from '../services/api';

export const useIntelligenceStore = create((set) => ({
  pricingInfo: null,
  ghostClients: [],
  isLoadingPricing: false,
  isLoadingGhosts: false,
  error: null,

  fetchPricingIntelligence: async (dealId) => {
    set({ isLoadingPricing: true, error: null, pricingInfo: null });
    try {
      const res = await api.get(`/intelligence/pricing/${dealId}`);
      set({ pricingInfo: res.data.data, isLoadingPricing: false });
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to fetch pricing intelligence', isLoadingPricing: false });
    }
  },

  runGhostRecovery: async () => {
    set({ isLoadingGhosts: true, error: null });
    try {
      const res = await api.get('/intelligence/ghost-recovery');
      set({ ghostClients: res.data.data, isLoadingGhosts: false });
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to run ghost recovery', isLoadingGhosts: false });
    }
  }
}));
