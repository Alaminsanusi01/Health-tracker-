import type { HealthLog } from "./firebase"

// Demo data for when Firebase is not available
export const demoHealthLogs: HealthLog[] = [
  {
    id: "demo_1",
    date: new Date().toISOString().split("T")[0],
    water: 2.5,
    sleep: 7.5,
    meals: ["Oatmeal with berries", "Grilled chicken salad", "Salmon with vegetables"],
    activity: { type: "running", duration: 30 },
    weight: 70.5,
    timestamp: Date.now(),
  },
  {
    id: "demo_2",
    date: new Date(Date.now() - 86400000).toISOString().split("T")[0],
    water: 2.0,
    sleep: 8.0,
    meals: ["Greek yogurt", "Turkey sandwich", "Pasta with vegetables"],
    activity: { type: "gym", duration: 45 },
    weight: 70.3,
    timestamp: Date.now() - 86400000,
  },
  {
    id: "demo_3",
    date: new Date(Date.now() - 172800000).toISOString().split("T")[0],
    water: 3.0,
    sleep: 6.5,
    meals: ["Smoothie bowl", "Quinoa salad", "Grilled fish"],
    activity: { type: "yoga", duration: 60 },
    weight: 70.8,
    timestamp: Date.now() - 172800000,
  },
  {
    id: "demo_4",
    date: new Date(Date.now() - 259200000).toISOString().split("T")[0],
    water: 2.2,
    sleep: 7.0,
    meals: ["Avocado toast", "Chicken wrap", "Stir-fry vegetables"],
    activity: { type: "walking", duration: 25 },
    weight: 71.0,
    timestamp: Date.now() - 259200000,
  },
  {
    id: "demo_5",
    date: new Date(Date.now() - 345600000).toISOString().split("T")[0],
    water: 2.8,
    sleep: 8.5,
    meals: ["Protein shake", "Salad bowl", "Lean beef with rice"],
    activity: { type: "cycling", duration: 40 },
    weight: 70.7,
    timestamp: Date.now() - 345600000,
  },
]

export const saveDemoHealthLog = (log: Omit<HealthLog, "id">) => {
  // In demo mode, we just simulate saving by adding to localStorage
  const existingLogs = JSON.parse(localStorage.getItem("vitatrack_demo_logs") || "[]")
  const newLog = {
    ...log,
    id: `demo_${Date.now()}`,
  }

  const updatedLogs = [newLog, ...existingLogs].slice(0, 30) // Keep only last 30 logs
  localStorage.setItem("vitatrack_demo_logs", JSON.stringify(updatedLogs))

  return newLog
}

export const getDemoHealthLogs = (): HealthLog[] => {
  if (typeof window === "undefined") return demoHealthLogs

  const savedLogs = JSON.parse(localStorage.getItem("vitatrack_demo_logs") || "[]")
  return savedLogs.length > 0 ? savedLogs : demoHealthLogs
}
