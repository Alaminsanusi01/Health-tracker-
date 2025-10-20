"use client"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "./theme-toggle"
import { BarChart3, PlusCircle, Heart, Home } from "lucide-react"
import { FirebaseStatus } from "./firebase-status"

interface NavigationProps {
  activeTab: "dashboard" | "input"
  onTabChange: (tab: "dashboard" | "input") => void
  onBackToLanding?: () => void
}

export function Navigation({ activeTab, onTabChange, onBackToLanding }: NavigationProps) {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-4 rounded-2xl mb-8"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className="flex items-center gap-2">
            <Heart className="h-8 w-8 text-red-500" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-red-500 bg-clip-text text-transparent">
              VitaTrack
            </h1>
          </motion.div>
          {onBackToLanding && (
            <Button variant="ghost" size="sm" onClick={onBackToLanding} className="glass-button ml-4">
              <Home className="h-4 w-4 mr-2" />
              Home
            </Button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-background/50 rounded-full p-1">
            <Button
              variant={activeTab === "dashboard" ? "default" : "ghost"}
              size="sm"
              onClick={() => onTabChange("dashboard")}
              className={`rounded-full ${activeTab === "dashboard" ? "glass-button-primary" : "glass-button"}`}
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              Dashboard
            </Button>
            <Button
              variant={activeTab === "input" ? "default" : "ghost"}
              size="sm"
              onClick={() => onTabChange("input")}
              className={`rounded-full ${activeTab === "input" ? "glass-button-primary" : "glass-button"}`}
            >
              <PlusCircle className="h-4 w-4 mr-2" />
              Log Data
            </Button>
          </div>

          <FirebaseStatus />
          <ThemeToggle />
        </div>
      </div>
    </motion.nav>
  )
}
