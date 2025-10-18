import { create } from 'zustand';

interface AuthState {
  address: string | null;
  setAddress: (address: string | null) => void;
  clear: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  address: null,
  setAddress: (address) => set({ address }),
  clear: () => set({ address: null }),
}));