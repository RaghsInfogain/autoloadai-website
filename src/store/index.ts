import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// --- UI Store Interface ---
interface UIState {
  theme: 'light' | 'dark';
  isMobileMenuOpen: boolean;
  isCommandPaletteOpen: boolean;
  dashboardApplication: string;
  dashboardEnvironment: string;
  dashboardType: 'server' | 'client';
  dashboardSearch: string;
  
  setTheme: (theme: 'light' | 'dark') => void;
  setMobileMenuOpen: (open: boolean) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setDashboardApplication: (app: string) => void;
  setDashboardEnvironment: (env: string) => void;
  setDashboardType: (type: 'server' | 'client') => void;
  setDashboardSearch: (query: string) => void;
}

// --- Notification Store Interface ---
interface NotificationState {
  unreadCount: number;
  notifications: any[];
  addNotification: (notification: any) => void;
  clearNotifications: () => void;
  setUnreadCount: (count: number) => void;
}

// --- UI Store Implementation ---
export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      theme: 'dark',
      isMobileMenuOpen: false,
      isCommandPaletteOpen: false,
      dashboardApplication: 'ecommerce',
      dashboardEnvironment: 'production',
      dashboardType: 'server',
      dashboardSearch: '',

      // Har parameter ke aage uska type define kar diya hai
      setTheme: (theme: 'light' | 'dark') => set({ theme }),
      setMobileMenuOpen: (open: boolean) => set({ isMobileMenuOpen: open }),
      setCommandPaletteOpen: (open: boolean) => set({ isCommandPaletteOpen: open }),
      setDashboardApplication: (app: string) => set({ dashboardApplication: app }),
      setDashboardEnvironment: (env: string) => set({ dashboardEnvironment: env }),
      setDashboardType: (type: 'server' | 'client') => set({ dashboardType: type }),
      setDashboardSearch: (query: string) => set({ dashboardSearch: query }),
    }),
    {
      name: 'ui-storage',
      // 'state' ko bhi type de diya UIState ka
      partialize: (state: UIState) => ({ theme: state.theme }),
    }
  )
);

// --- Notification Store Implementation ---
export const useNotificationStore = create<NotificationState>((set) => ({
  unreadCount: 5,
  notifications: [],
  // 'notification' aur 'state' dono ko types de diye
  addNotification: (notification: any) => 
    set((state: NotificationState) => ({ 
      notifications: [notification, ...state.notifications],
      unreadCount: state.unreadCount + 1 
    })),
  clearNotifications: () => set({ notifications: [], unreadCount: 0 }),
  setUnreadCount: (count: number) => set({ unreadCount: count }),
}));