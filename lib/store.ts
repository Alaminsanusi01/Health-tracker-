import { create } from "zustand"
import type { HealthLog } from "./firebase"

interface HealthStore {
  logs: HealthLog[]
  currentLog: Partial<HealthLog>
  setLogs: (logs: HealthLog[]) => void
  updateCurrentLog: (data: Partial<HealthLog>) => void
  resetCurrentLog: () => void
}

export const useHealthStore = create<HealthStore>((set) => ({
  logs: [],
  currentLog: {
    date: new Date().toISOString().split("T")[0],
    water: 0,
    sleep: 0,
    meals: [],
    activity: { type: "", duration: 0 },
    weight: 0,
    timestamp: Date.now(),
  },
  setLogs: (logs) => set({ logs }),
  updateCurrentLog: (data) =>
    set((state) => ({
      currentLog: { ...state.currentLog, ...data },
    })),
  resetCurrentLog: () =>
    set({
      currentLog: {
        date: new Date().toISOString().split("T")[0],
        water: 0,
        sleep: 0,
        meals: [],
        activity: { type: "", duration: 0 },
        weight: 0,
        timestamp: Date.now(),
      },
    }),
}))
