"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Cloud, CloudOff } from "lucide-react"
import { isFirebaseInitialized } from "@/lib/firebase"

export function FirebaseStatus() {
  const isConnected = isFirebaseInitialized()

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex items-center gap-2"
    >
      <Badge variant={isConnected ? "default" : "secondary"} className="glass-card">
        {isConnected ? (
          <>
            <Cloud className="h-3 w-3 mr-1" />
            Live Sync
          </>
        ) : (
          <>
            <CloudOff className="h-3 w-3 mr-1" />
            Demo Mode
          </>
        )}
      </Badge>
    </motion.div>
  )
}
