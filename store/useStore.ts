import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User, ActivityLog } from "@/types/user";

interface AppStore {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  loggedInUser: User | null;
  setLoggedInUser: (user: User) => void;
  activityLogs: ActivityLog[];
  addActivityLog: (log: Omit<ActivityLog, "id" | "timestamp">) => void;
}

export const useStore = create<AppStore>()(
  persist(
    (set) => ({
      isDarkMode: false,
      toggleDarkMode: () =>
        set((state) => {
          const newMode = !state.isDarkMode;
          if (typeof document !== "undefined") {
            if (newMode) {
              document.documentElement.classList.add("dark");
            } else {
              document.documentElement.classList.remove("dark");
            }
          }
          return { isDarkMode: newMode };
        }),
      loggedInUser: null,
      setLoggedInUser: (user) => set({ loggedInUser: user }),
      activityLogs: [],
      addActivityLog: (log) =>
        set((state) => ({
          activityLogs: [
            {
              ...log,
              id: Date.now().toString(),
              timestamp: new Date(),
            },
            ...state.activityLogs,
          ].slice(0, 50), // Keep only last 50 logs
        })),
    }),
    {
      name: "user-management-store",
      partialize: (state) => ({
        isDarkMode: state.isDarkMode,
        activityLogs: state.activityLogs,
        loggedInUser: state.loggedInUser,
      }),
    }
  )
);
