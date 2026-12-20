import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type ThemeMode = 'normal' | 'lectura' | 'nocturno';

interface ThemeState {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  toggleLectura: () => void;
  toggleNocturno: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      mode: 'normal',
      setMode: (mode) => set({ mode }),
      toggleLectura: () => set((state) => ({ 
        mode: state.mode === 'lectura' ? 'normal' : 'lectura' 
      })),
      toggleNocturno: () => set((state) => ({ 
        mode: state.mode === 'nocturno' ? 'normal' : 'nocturno' 
      })),
    }),
    {
      name: 'folio-theme-storage',
    }
  )
);
