import { initializeApp, getApps, getApp } from "firebase/app"
import { getFirestore, collection, doc, setDoc, onSnapshot, query, orderBy, limit } from "firebase/firestore"

// Validate Firebase configuration
const validateFirebaseConfig = () => {
  const requiredEnvVars = [
    "NEXT_PUBLIC_FIREBASE_API_KEY",
    "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
    "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
    "NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET",
    "NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID",
    "NEXT_PUBLIC_FIREBASE_APP_ID",
  ]

  for (const envVar of requiredEnvVars) {
    if (!process.env[envVar]) {
      console.log(`Missing Firebase environment variable: ${envVar}`)
      return false
    }
  }
  return true
}

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

// Initialize Firebase only on client side and with valid config
let app: any = null
let db: any = null
let isFirebaseAvailable = false

if (typeof window !== "undefined" && validateFirebaseConfig()) {
  try {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp()
    db = getFirestore(app)
    isFirebaseAvailable = true
    console.log("Firebase initialized successfully")
  } catch (error) {
    console.log("Firebase initialization failed, using demo mode:", error)
    isFirebaseAvailable = false
  }
} else {
  console.log("Firebase not available - using demo mode")
}

// Generate or get user UUID
export const getUserId = (): string => {
  if (typeof window === "undefined") return ""

  let userId = localStorage.getItem("vitatrack_user_id")
  if (!userId) {
    userId = "user_" + Math.random().toString(36).substr(2, 9) + Date.now().toString(36)
    localStorage.setItem("vitatrack_user_id", userId)
  }
  return userId
}

export interface HealthLog {
  id: string
  date: string
  water: number
  sleep: number
  meals: string[]
  activity: {
    type: string
    duration: number
  }
  weight: number
  timestamp: number
}

export const saveHealthLog = async (log: Omit<HealthLog, "id">) => {
  if (!isFirebaseAvailable || !db || typeof window === "undefined") {
    throw new Error("Firebase not available")
  }

  const userId = getUserId()
  if (!userId) {
    throw new Error("No user ID available")
  }

  const logId = `${log.date}_${Date.now()}`

  try {
    await setDoc(doc(db, "users", userId, "logs", logId), {
      ...log,
      id: logId,
    })
  } catch (error) {
    console.error("Error saving health log:", error)
    throw error
  }
}

export const subscribeToHealthLogs = (callback: (logs: HealthLog[]) => void) => {
  if (!isFirebaseAvailable || !db || typeof window === "undefined") {
    console.log("Firebase not available for subscription")
    return () => {}
  }

  const userId = getUserId()
  if (!userId) {
    console.error("No user ID available")
    return () => {}
  }

  try {
    const q = query(collection(db, "users", userId, "logs"), orderBy("timestamp", "desc"), limit(30))

    return onSnapshot(
      q,
      (snapshot) => {
        const logs: HealthLog[] = []
        snapshot.forEach((doc) => {
          logs.push(doc.data() as HealthLog)
        })
        callback(logs)
      },
      (error) => {
        console.error("Error listening to health logs:", error)
        callback([]) // Return empty array on error
      },
    )
  } catch (error) {
    console.error("Error setting up health logs subscription:", error)
    return () => {}
  }
}

// Check if Firebase is properly initialized
export const isFirebaseInitialized = (): boolean => {
  return isFirebaseAvailable && db !== null && typeof window !== "undefined"
}
