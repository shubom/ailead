import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useConfigStore = create(
  persist(
    (set) => ({
      language: 'en',
      currency: 'USD',
      currencySymbol: '$',

      setLanguage: (lang) => set({ language: lang }),
      
      setCurrency: (curr) => {
        const symbols = {
          'USD': '$',
          'INR': '₹',
          'EUR': '€',
          'GBP': '£'
        };
        set({ currency: curr, currencySymbol: symbols[curr] || '$' });
      },

      formatPrice: (amount) => {
        const { currency, currencySymbol } = useConfigStore.getState();
        // Simple conversion logic for demo (USD to others)
        let converted = amount;
        if (currency === 'INR') converted = amount * 83;
        if (currency === 'EUR') converted = amount * 0.92;
        if (currency === 'GBP') converted = amount * 0.79;

        return `${currencySymbol}${converted.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
      }
    }),
    {
      name: 'config-storage',
    }
  )
);
