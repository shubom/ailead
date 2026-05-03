import { create } from 'zustand';
import { io } from 'socket.io-client';
import toast from 'react-hot-toast';
import { useAuthStore } from './authStore';

const SOCKET_URL = import.meta.env.VITE_API_URL?.replace('/api/v1', '') || window.location.origin;

export const useSocketStore = create((set, get) => ({
  socket: null,
  notifications: [],

  initSocket: (orgId) => {
    const { token } = useAuthStore.getState();
    if (get().socket || !token) return;

    const socket = io(SOCKET_URL, {
      auth: { token },
      withCredentials: true,
      transports: ['polling', 'websocket'],
      reconnectionAttempts: 3
    });

    socket.on('connect', () => {
      socket.emit('join_org', orgId);
    });

    // Handle Real-time Alerts
    socket.on('notification', (data) => {
      set((state) => ({ notifications: [data, ...state.notifications] }));
      
      // Show dynamic toast based on type
      if (data.type === 'HOT_LEAD') {
        toast('🔥 HOT LEAD DETECTED!', { 
          icon: '🚀', 
          duration: 6000,
          style: { border: '2px solid #ef4444', background: '#7f1d1d' } 
        });
      } else if (data.type === 'MEETING_BOOKED') {
        toast.success(`📅 Meeting Booked: ${data.title}`);
      } else {
        toast.success(data.message);
      }
    });

    set({ socket });
  },

  disconnectSocket: () => {
    if (get().socket) {
      get().socket.disconnect();
      set({ socket: null });
    }
  }
}));
