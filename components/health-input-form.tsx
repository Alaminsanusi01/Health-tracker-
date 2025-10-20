"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AnimatedInput } from "./animated-input"
import { useHealthStore } from "@/lib/store"
import { saveHealthLog, isFirebaseInitialized } from "@/lib/firebase"
import { Droplets, Moon, Utensils, Activity, Weight, Save } from "lucide-react"
import { toast } from "sonner"
import { saveDemoHealthLog } from "@/lib/demo-data"

export function HealthInputForm() {
  const { currentLog, updateCurrentLog, resetCurrentLog } = useHealthStore()
  const [isLoading, setIsLoading] = useState(false)

  const handleSave = async () => {
    setIsLoading(true)
    try {
      const logData = {
        date: currentLog.date || new Date().toISOString().split("T")[0],
        water: currentLog.water || 0,
        sleep: currentLog.sleep || 0,
        meals: currentLog.meals || [],
        activity: currentLog.activity || { type: "", duration: 0 },
        weight: currentLog.weight || 0,
        timestamp: Date.now(),
      }

      if (isFirebaseInitialized()) {
        await saveHealthLog(logData)
      } else {
        // Use demo mode
        saveDemoHealthLog(logData)
        // Update the store manually in demo mode
        const { logs, setLogs } = useHealthStore.getState()
        const newLog = { ...logData, id: `demo_${Date.now()}` }
        setLogs([newLog, ...logs])
      }

      toast.success("Health data saved successfully!", {
        description: isFirebaseInitialized()
          ? "Your daily metrics have been recorded."
          : "Data saved locally (demo mode).",
      })

      resetCurrentLog()
    } catch (error) {
      console.error("Save error:", error)
      toast.error("Failed to save health data", {
        description: "Please try again.",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const addMeal = (meal: string) => {
    if (meal.trim()) {
      updateCurrentLog({
        meals: [...(currentLog.meals || []), meal.trim()],
      })
    }
  }

  const removeMeal = (index: number) => {
    const newMeals = [...(currentLog.meals || [])]
    newMeals.splice(index, 1)
    updateCurrentLog({ meals: newMeals })
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
          Track Your Health Today
        </h2>
        <p className="text-muted-foreground mt-2">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        <AnimatedInput
          label="Water Intake"
          value={currentLog.water || 0}
          onChange={(value) => updateCurrentLog({ water: value })}
          unit="liters"
          step={0.25}
          max={10}
          icon={<Droplets className="h-6 w-6" />}
        />

        <AnimatedInput
          label="Sleep Hours"
          value={currentLog.sleep || 0}
          onChange={(value) => updateCurrentLog({ sleep: value })}
          unit="hours"
          step={0.5}
          max={24}
          icon={<Moon className="h-6 w-6" />}
        />

        <AnimatedInput
          label="Activity Duration"
          value={currentLog.activity?.duration || 0}
          onChange={(value) =>
            updateCurrentLog({
              activity: { ...currentLog.activity, duration: value } as any,
            })
          }
          unit="minutes"
          step={5}
          max={480}
          icon={<Activity className="h-6 w-6" />}
        />

        <AnimatedInput
          label="Weight"
          value={currentLog.weight || 0}
          onChange={(value) => updateCurrentLog({ weight: value })}
          unit="kg"
          step={0.1}
          max={300}
          icon={<Weight className="h-6 w-6" />}
        />
      </div>

      {/* Activity Type */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Activity Type
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Select
              value={currentLog.activity?.type || ""}
              onValueChange={(value) =>
                updateCurrentLog({
                  activity: { ...currentLog.activity, type: value } as any,
                })
              }
            >
              <SelectTrigger className="glass-input">
                <SelectValue placeholder="Select activity type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="walking">Walking</SelectItem>
                <SelectItem value="running">Running</SelectItem>
                <SelectItem value="cycling">Cycling</SelectItem>
                <SelectItem value="swimming">Swimming</SelectItem>
                <SelectItem value="gym">Gym Workout</SelectItem>
                <SelectItem value="yoga">Yoga</SelectItem>
                <SelectItem value="sports">Sports</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
      </motion.div>

      {/* Meals */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Utensils className="h-5 w-5" />
              Meals
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                placeholder="Add a meal..."
                className="glass-input"
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    addMeal(e.currentTarget.value)
                    e.currentTarget.value = ""
                  }
                }}
              />
              <Button
                onClick={() => {
                  const input = document.querySelector('input[placeholder="Add a meal..."]') as HTMLInputElement
                  if (input) {
                    addMeal(input.value)
                    input.value = ""
                  }
                }}
                className="glass-button"
              >
                Add
              </Button>
            </div>

            <div className="space-y-2">
              {currentLog.meals?.map((meal, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex items-center justify-between p-3 bg-background/50 rounded-lg"
                >
                  <span>{meal}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeMeal(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    Remove
                  </Button>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Save Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-center"
      >
        <Button onClick={handleSave} disabled={isLoading} size="lg" className="glass-button-primary px-8 py-6 text-lg">
          <Save className="h-5 w-5 mr-2" />
          {isLoading ? "Saving..." : "Save Today's Data"}
        </Button>
      </motion.div>
    </div>
  )
}
