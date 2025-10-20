"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { LandingPage } from "@/components/landing-page"
import { Navigation } from "@/components/navigation"
import { EnhancedDashboard } from "@/components/enhanced-dashboard"
import { EnhancedHealthInputForm } from "@/components/enhanced-health-input-form"
import { useHealthStore } from "@/lib/store"
import { subscribeToHealthLogs, isFirebaseInitialized } from "@/lib/firebase"
import { getDemoHealthLogs } from "@/lib/demo-data"
import { Toaster } from "sonner"
import { Card, CardContent } from "@/components/ui/card"
import { Loader2 } from "lucide-react"

type AppView = "landing" | "dashboard" | "input"

export default function Home() {
  const [currentView, setCurrentView] = useState<AppView>("landing")
  const [activeTab, setActiveTab] = useState<"dashboard" | "input">("dashboard")
  const [isLoading, setIsLoading] = useState(false)
  const [isInitialized, setIsInitialized] = useState(false)
  const { setLogs } = useHealthStore()

  const initializeHealthData = async () => {
    if (isInitialized) return

    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500)) // Smooth loading experience

      if (isFirebaseInitialized()) {
        console.log("Initializing with Firebase")
        const unsubscribe = subscribeToHealthLogs((logs) => {
          setLogs(logs)
          setIsLoading(false)
          setIsInitialized(true)
        })
        return unsubscribe
      } else {
        console.log("Initializing with demo data")
        setLogs(getDemoHealthLogs())
        setIsLoading(false)
        setIsInitialized(true)
        return () => {}
      }
    } catch (error) {
      console.error("Error initializing app:", error)
      setLogs(getDemoHealthLogs())
      setIsLoading(false)
      setIsInitialized(true)
      return () => {}
    }
  }

  const handleGetStarted = async () => {
    setCurrentView("dashboard")
    await initializeHealthData()
  }

  const handleTabChange = (tab: "dashboard" | "input") => {
    setActiveTab(tab)
    setCurrentView(tab)
  }

  const handleBackToLanding = () => {
    setCurrentView("landing")
  }

  if (currentView === "landing") {
    return (
      <>
        <LandingPage onGetStarted={handleGetStarted} />
        <Toaster
          position="top-right"
          toastOptions={{
            className: "glass-card",
          }}
        />
      </>
    )
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center">
        <Card className="glass-card p-8">
          <CardContent className="flex flex-col items-center gap-6">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            >
              <Loader2 className="h-12 w-12 text-primary" />
            </motion.div>
            <div className="text-center">
              <p className="text-xl font-medium mb-2">Setting up your health dashboard...</p>
              <p className="text-sm text-muted-foreground">Preparing your personalized experience</p>
            </div>
            <div className="flex gap-2">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, delay: i * 0.2 }}
                  className="w-2 h-2 bg-primary rounded-full"
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <Navigation activeTab={activeTab} onTabChange={handleTabChange} onBackToLanding={handleBackToLanding} />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: activeTab === "dashboard" ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: activeTab === "dashboard" ? 20 : -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === "dashboard" ? <EnhancedDashboard /> : <EnhancedHealthInputForm />}
          </motion.div>
        </AnimatePresence>
      </div>

      <Toaster
        position="top-right"
        toastOptions={{
          className: "glass-card",
        }}
      />
    </div>
  )
}
