"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { AnimatedInput } from "./animated-input"
import { useHealthStore } from "@/lib/store"
import { saveHealthLog, isFirebaseInitialized } from "@/lib/firebase"
import {
  Droplets,
  Moon,
  Utensils,
  Activity,
  Weight,
  Save,
  Heart,
  Brain,
  Smile,
  Thermometer,
  Pill,
  Coffee,
  Cigarette,
  Wine,
  Apple,
  Dumbbell,
  TreePine,
  Book,
  Gamepad2,
  Users,
  Palette,
  Plane,
  Zap,
} from "lucide-react"
import { toast } from "sonner"
import { saveDemoHealthLog } from "@/lib/demo-data"

const ACTIVITY_CATEGORIES = {
  fitness: {
    icon: <Dumbbell className="h-4 w-4" />,
    label: "Fitness",
    activities: [
      "Running",
      "Walking",
      "Gym Workout",
      "Weight Training",
      "Cardio",
      "CrossFit",
      "Pilates",
      "Yoga",
      "Stretching",
      "HIIT",
    ],
  },
  sports: {
    icon: <Activity className="h-4 w-4" />,
    label: "Sports",
    activities: [
      "Football",
      "Basketball",
      "Tennis",
      "Swimming",
      "Cycling",
      "Golf",
      "Baseball",
      "Volleyball",
      "Badminton",
      "Table Tennis",
    ],
  },
  outdoor: {
    icon: <TreePine className="h-4 w-4" />,
    label: "Outdoor",
    activities: [
      "Hiking",
      "Rock Climbing",
      "Camping",
      "Fishing",
      "Gardening",
      "Beach Activities",
      "Skiing",
      "Snowboarding",
      "Surfing",
      "Kayaking",
    ],
  },
  recreational: {
    icon: <Gamepad2 className="h-4 w-4" />,
    label: "Recreation",
    activities: [
      "Dancing",
      "Bowling",
      "Mini Golf",
      "Arcade Games",
      "Board Games",
      "Video Games",
      "Pool/Billiards",
      "Darts",
      "Karaoke",
      "Escape Room",
    ],
  },
  social: {
    icon: <Users className="h-4 w-4" />,
    label: "Social",
    activities: [
      "Hanging with Friends",
      "Family Time",
      "Date Night",
      "Party",
      "Networking Event",
      "Community Service",
      "Club Meeting",
      "Workshop",
    ],
  },
  creative: {
    icon: <Palette className="h-4 w-4" />,
    label: "Creative",
    activities: [
      "Drawing",
      "Painting",
      "Photography",
      "Writing",
      "Music Practice",
      "Crafting",
      "Cooking",
      "Baking",
      "Knitting",
      "Pottery",
    ],
  },
  learning: {
    icon: <Book className="h-4 w-4" />,
    label: "Learning",
    activities: [
      "Reading",
      "Online Course",
      "Language Learning",
      "Coding",
      "Studying",
      "Research",
      "Podcast",
      "Documentary",
      "Tutorial",
    ],
  },
  travel: {
    icon: <Plane className="h-4 w-4" />,
    label: "Travel",
    activities: [
      "Sightseeing",
      "Museum Visit",
      "City Tour",
      "Road Trip",
      "Flight",
      "Train Journey",
      "Cruise",
      "Adventure Tour",
    ],
  },
}

const MOOD_OPTIONS = [
  { value: "excellent", label: "Excellent", emoji: "😄", color: "text-green-500" },
  { value: "good", label: "Good", emoji: "😊", color: "text-blue-500" },
  { value: "okay", label: "Okay", emoji: "😐", color: "text-yellow-500" },
  { value: "poor", label: "Poor", emoji: "😔", color: "text-orange-500" },
  { value: "terrible", label: "Terrible", emoji: "😢", color: "text-red-500" },
]

const ENERGY_LEVELS = [
  { value: 1, label: "Very Low" },
  { value: 2, label: "Low" },
  { value: 3, label: "Moderate" },
  { value: 4, label: "High" },
  { value: 5, label: "Very High" },
]

export function EnhancedHealthInputForm() {
  const { currentLog, updateCurrentLog, resetCurrentLog } = useHealthStore()
  const [isLoading, setIsLoading] = useState(false)
  const [selectedActivityCategory, setSelectedActivityCategory] = useState("fitness")
  const [customActivity, setCustomActivity] = useState("")
  const [selectedMood, setSelectedMood] = useState("")
  const [energyLevel, setEnergyLevel] = useState([3])
  const [stressLevel, setStressLevel] = useState([3])
  const [symptoms, setSymptoms] = useState<string[]>([])
  const [medications, setMedications] = useState<string[]>([])
  const [notes, setNotes] = useState("")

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
        mood: selectedMood,
        energyLevel: energyLevel[0],
        stressLevel: stressLevel[0],
        symptoms,
        medications,
        notes,
        timestamp: Date.now(),
      }

      if (isFirebaseInitialized()) {
        await saveHealthLog(logData)
      } else {
        saveDemoHealthLog(logData)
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
      setSelectedMood("")
      setEnergyLevel([3])
      setStressLevel([3])
      setSymptoms([])
      setMedications([])
      setNotes("")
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

  const addSymptom = (symptom: string) => {
    if (symptom.trim() && !symptoms.includes(symptom.trim())) {
      setSymptoms([...symptoms, symptom.trim()])
    }
  }

  const removeSymptom = (symptom: string) => {
    setSymptoms(symptoms.filter((s) => s !== symptom))
  }

  const addMedication = (medication: string) => {
    if (medication.trim() && !medications.includes(medication.trim())) {
      setMedications([...medications, medication.trim()])
    }
  }

  const removeMedication = (medication: string) => {
    setMedications(medications.filter((m) => m !== medication))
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

      <Tabs defaultValue="basics" className="w-full">
        <TabsList className="grid w-full grid-cols-5 glass-card">
          <TabsTrigger value="basics">Basics</TabsTrigger>
          <TabsTrigger value="activities">Activities</TabsTrigger>
          <TabsTrigger value="wellness">Wellness</TabsTrigger>
          <TabsTrigger value="health">Health</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
        </TabsList>

        <TabsContent value="basics" className="space-y-6">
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
              label="Weight"
              value={currentLog.weight || 0}
              onChange={(value) => updateCurrentLog({ weight: value })}
              unit="kg"
              step={0.1}
              max={300}
              icon={<Weight className="h-6 w-6" />}
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6 rounded-2xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <Heart className="h-6 w-6 text-red-500" />
                <label className="text-lg font-semibold">Heart Rate</label>
              </div>
              <Input
                type="number"
                placeholder="Enter BPM"
                className="glass-input text-center text-lg"
                min="40"
                max="200"
              />
            </motion.div>
          </div>

          {/* Meals Section */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Utensils className="h-5 w-5" />
                  Meals & Nutrition
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Add a meal or snack..."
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
                      const input = document.querySelector(
                        'input[placeholder="Add a meal or snack..."]',
                      ) as HTMLInputElement
                      if (input) {
                        addMeal(input.value)
                        input.value = ""
                      }
                    }}
                    className="glass-button"
                  >
                    <Apple className="h-4 w-4 mr-2" />
                    Add
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {currentLog.meals?.map((meal, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="flex items-center justify-between p-3 bg-background/50 rounded-lg"
                    >
                      <span className="text-sm">{meal}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeMeal(index)}
                        className="text-red-500 hover:text-red-700 h-6 w-6 p-0"
                      >
                        ×
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="activities" className="space-y-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Activity Tracking
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <AnimatedInput
                    label="Duration"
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

                  <div className="glass-card p-6 rounded-2xl">
                    <div className="flex items-center gap-3 mb-4">
                      <Thermometer className="h-6 w-6 text-orange-500" />
                      <label className="text-lg font-semibold">Intensity</label>
                    </div>
                    <Select>
                      <SelectTrigger className="glass-input">
                        <SelectValue placeholder="Select intensity" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="light">Light</SelectItem>
                        <SelectItem value="moderate">Moderate</SelectItem>
                        <SelectItem value="vigorous">Vigorous</SelectItem>
                        <SelectItem value="intense">Intense</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Activity Categories */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Activity Categories</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
                    {Object.entries(ACTIVITY_CATEGORIES).map(([key, category]) => (
                      <Button
                        key={key}
                        variant={selectedActivityCategory === key ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedActivityCategory(key)}
                        className={`glass-button ${selectedActivityCategory === key ? "glass-button-primary" : ""}`}
                      >
                        {category.icon}
                        <span className="ml-2 text-xs">{category.label}</span>
                      </Button>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {ACTIVITY_CATEGORIES[selectedActivityCategory as keyof typeof ACTIVITY_CATEGORIES].activities.map(
                      (activity) => (
                        <Button
                          key={activity}
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            updateCurrentLog({
                              activity: { ...currentLog.activity, type: activity } as any,
                            })
                          }
                          className={`glass-button text-xs ${
                            currentLog.activity?.type === activity ? "glass-button-primary" : ""
                          }`}
                        >
                          {activity}
                        </Button>
                      ),
                    )}
                  </div>

                  <div className="mt-4">
                    <Input
                      placeholder="Or enter custom activity..."
                      value={customActivity}
                      onChange={(e) => setCustomActivity(e.target.value)}
                      className="glass-input"
                      onKeyPress={(e) => {
                        if (e.key === "Enter" && customActivity.trim()) {
                          updateCurrentLog({
                            activity: { ...currentLog.activity, type: customActivity } as any,
                          })
                          setCustomActivity("")
                        }
                      }}
                    />
                  </div>
                </div>

                {currentLog.activity?.type && (
                  <div className="p-4 bg-primary/10 rounded-lg">
                    <p className="text-sm">
                      <strong>Selected Activity:</strong> {currentLog.activity.type} for{" "}
                      {currentLog.activity.duration || 0} minutes
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="wellness" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Mood Tracking */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Smile className="h-5 w-5" />
                    Mood
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 gap-2">
                    {MOOD_OPTIONS.map((mood) => (
                      <Button
                        key={mood.value}
                        variant={selectedMood === mood.value ? "default" : "outline"}
                        onClick={() => setSelectedMood(mood.value)}
                        className={`glass-button justify-start ${
                          selectedMood === mood.value ? "glass-button-primary" : ""
                        }`}
                      >
                        <span className="text-lg mr-2">{mood.emoji}</span>
                        <span className={mood.color}>{mood.label}</span>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Energy & Stress Levels */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5" />
                    Energy & Stress
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Energy Level</label>
                    <Slider
                      value={energyLevel}
                      onValueChange={setEnergyLevel}
                      max={5}
                      min={1}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>Very Low</span>
                      <span>Very High</span>
                    </div>
                    <p className="text-sm mt-2">Current: {ENERGY_LEVELS[energyLevel[0] - 1]?.label}</p>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Stress Level</label>
                    <Slider
                      value={stressLevel}
                      onValueChange={setStressLevel}
                      max={5}
                      min={1}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>Very Low</span>
                      <span>Very High</span>
                    </div>
                    <p className="text-sm mt-2">Current: {ENERGY_LEVELS[stressLevel[0] - 1]?.label}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Habits Tracking */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Coffee className="h-5 w-5" />
                  Daily Habits
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <Coffee className="h-8 w-8 mx-auto mb-2 text-amber-600" />
                    <Input type="number" placeholder="Cups" className="glass-input text-center" min="0" max="20" />
                    <label className="text-xs text-muted-foreground">Coffee</label>
                  </div>
                  <div className="text-center">
                    <Wine className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                    <Input type="number" placeholder="Drinks" className="glass-input text-center" min="0" max="20" />
                    <label className="text-xs text-muted-foreground">Alcohol</label>
                  </div>
                  <div className="text-center">
                    <Cigarette className="h-8 w-8 mx-auto mb-2 text-gray-600" />
                    <Input type="number" placeholder="Count" className="glass-input text-center" min="0" max="100" />
                    <label className="text-xs text-muted-foreground">Cigarettes</label>
                  </div>
                  <div className="text-center">
                    <Book className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                    <Input type="number" placeholder="Minutes" className="glass-input text-center" min="0" max="1440" />
                    <label className="text-xs text-muted-foreground">Reading</label>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="health" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Symptoms */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Thermometer className="h-5 w-5" />
                    Symptoms
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add symptom..."
                      className="glass-input"
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          addSymptom(e.currentTarget.value)
                          e.currentTarget.value = ""
                        }
                      }}
                    />
                    <Button
                      onClick={() => {
                        const input = document.querySelector('input[placeholder="Add symptom..."]') as HTMLInputElement
                        if (input) {
                          addSymptom(input.value)
                          input.value = ""
                        }
                      }}
                      className="glass-button"
                    >
                      Add
                    </Button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {symptoms.map((symptom, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="glass-card cursor-pointer"
                        onClick={() => removeSymptom(symptom)}
                      >
                        {symptom} ×
                      </Badge>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {["Headache", "Fatigue", "Nausea", "Fever", "Cough", "Sore Throat"].map((symptom) => (
                      <Button
                        key={symptom}
                        variant="outline"
                        size="sm"
                        onClick={() => addSymptom(symptom)}
                        className="glass-button text-xs"
                      >
                        {symptom}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Medications */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Pill className="h-5 w-5" />
                    Medications
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add medication..."
                      className="glass-input"
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          addMedication(e.currentTarget.value)
                          e.currentTarget.value = ""
                        }
                      }}
                    />
                    <Button
                      onClick={() => {
                        const input = document.querySelector(
                          'input[placeholder="Add medication..."]',
                        ) as HTMLInputElement
                        if (input) {
                          addMedication(input.value)
                          input.value = ""
                        }
                      }}
                      className="glass-button"
                    >
                      Add
                    </Button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {medications.map((medication, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="glass-card cursor-pointer"
                        onClick={() => removeMedication(medication)}
                      >
                        {medication} ×
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Vital Signs */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5" />
                  Vital Signs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Blood Pressure</label>
                    <div className="flex gap-1">
                      <Input placeholder="120" className="glass-input text-center" />
                      <span className="flex items-center">/</span>
                      <Input placeholder="80" className="glass-input text-center" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Temperature (°C)</label>
                    <Input placeholder="36.5" className="glass-input text-center" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Blood Sugar</label>
                    <Input placeholder="mg/dL" className="glass-input text-center" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Oxygen Sat (%)</label>
                    <Input placeholder="98" className="glass-input text-center" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="notes" className="space-y-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  Daily Notes & Reflections
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="How are you feeling today? Any thoughts, goals, or reflections..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="glass-input min-h-[120px]"
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Gratitude</label>
                    <Textarea placeholder="What are you grateful for today?" className="glass-input h-20" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Goals</label>
                    <Textarea placeholder="What do you want to achieve?" className="glass-input h-20" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Challenges</label>
                    <Textarea placeholder="What challenges did you face?" className="glass-input h-20" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>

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
