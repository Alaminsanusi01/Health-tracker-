"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import {
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  RadialBarChart,
  RadialBar,
} from "recharts"
import { useHealthStore } from "@/lib/store"
import { Droplets, Moon, Activity, Weight, Target, Award, Calendar, Zap, Heart, Brain } from "lucide-react"

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8"]

export function EnhancedDashboard() {
  const { logs } = useHealthStore()

  // Debug logging for data validation
  console.log("EnhancedDashboard Debug - Logs data:", {
    totalLogs: logs.length,
    sampleLog: logs[0],
    logsType: typeof logs,
    isLogsArray: Array.isArray(logs)
  })

  // Process data for charts
  const last7Days = logs.slice(0, 7).reverse()
  const last30Days = logs.slice(0, 30)

  console.log("EnhancedDashboard Debug - Processed data:", {
    last7DaysCount: last7Days.length,
    last30DaysCount: last30Days.length,
    last7DaysSample: last7Days[0]
  })

  const waterData = last7Days.map((log) => ({
    date: new Date(log.date).toLocaleDateString("en-US", { weekday: "short" }),
    water: log.water,
    goal: 2.5,
  }))

  const sleepData = last7Days.map((log) => ({
    date: new Date(log.date).toLocaleDateString("en-US", { weekday: "short" }),
    sleep: log.sleep,
    goal: 8,
  }))

  const activityData = logs.slice(0, 5).map((log) => ({
    name: log.activity.type || "Rest",
    value: log.activity.duration,
    fill: COLORS[Math.floor(Math.random() * COLORS.length)],
  }))

  console.log("EnhancedDashboard Debug - Activity data:", {
    activityDataLength: activityData.length,
    activityDataSample: activityData[0],
    logsSliceLength: logs.slice(0, 5).length
  })

  const todayLog = logs.find((log) => log.date === new Date().toISOString().split("T")[0])

  console.log("EnhancedDashboard Debug - Today log:", {
    todayLogFound: !!todayLog,
    todayLogDate: todayLog?.date,
    todayLogWater: todayLog?.water,
    todayLogSleep: todayLog?.sleep,
    todayLogActivity: todayLog?.activity
  })

  // Calculate streaks and achievements
  const waterStreak = calculateStreak(logs, "water", 2.0)
  const sleepStreak = calculateStreak(logs, "sleep", 7.0)
  const activityStreak = calculateStreak(logs, "activity", 30)

  // Health score calculation
  const healthScore = calculateHealthScore(todayLog)

  // Weekly averages
  const weeklyAverages = calculateWeeklyAverages(last7Days)

  // Radial chart data for health metrics
  const radialData = [
    {
      name: "Water",
      value: ((todayLog?.water || 0) / 3) * 100,
      fill: "#3b82f6",
    },
    {
      name: "Sleep",
      value: ((todayLog?.sleep || 0) / 9) * 100,
      fill: "#8b5cf6",
    },
    {
      name: "Activity",
      value: ((todayLog?.activity.duration || 0) / 60) * 100,
      fill: "#10b981",
    },
  ]

  return (
    <div className="space-y-8">
      {/* Health Score & Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}>
          <Card className="glass-card relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-blue-500/10" />
            <CardContent className="p-6 text-center relative z-10">
              <div className="flex items-center justify-center mb-4">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">{healthScore}</span>
                  </div>
                  <div className="absolute -top-1 -right-1">
                    <Zap className="h-6 w-6 text-yellow-500" />
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-semibold mb-1">Health Score</h3>
              <p className="text-sm text-muted-foreground">
                {healthScore >= 80 ? "Excellent!" : healthScore >= 60 ? "Good" : "Needs Improvement"}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Today's Progress</h3>
                <Target className="h-5 w-5 text-primary" />
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Water Goal</span>
                    <span>{todayLog?.water || 0}L / 2.5L</span>
                  </div>
                  <Progress value={((todayLog?.water || 0) / 2.5) * 100} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Sleep Goal</span>
                    <span>{todayLog?.sleep || 0}h / 8h</span>
                  </div>
                  <Progress value={((todayLog?.sleep || 0) / 8) * 100} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Activity Goal</span>
                    <span>{todayLog?.activity.duration || 0}m / 30m</span>
                  </div>
                  <Progress value={((todayLog?.activity.duration || 0) / 30) * 100} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }}>
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Achievements</h3>
                <Award className="h-5 w-5 text-yellow-500" />
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <Droplets className="h-4 w-4 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{waterStreak} Day Water Streak</p>
                    <p className="text-xs text-muted-foreground">Keep it up!</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
                    <Moon className="h-4 w-4 text-purple-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{sleepStreak} Day Sleep Streak</p>
                    <p className="text-xs text-muted-foreground">Well rested!</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                    <Activity className="h-4 w-4 text-green-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{activityStreak} Day Active Streak</p>
                    <p className="text-xs text-muted-foreground">Stay moving!</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Detailed Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-3">
                <Droplets className="h-6 w-6 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">{todayLog?.water || 0}L</div>
              <div className="text-sm text-muted-foreground">Water Today</div>
              <Badge variant="secondary" className="mt-2 text-xs">
                {weeklyAverages.water.toFixed(1)}L avg
              </Badge>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-3">
                <Moon className="h-6 w-6 text-purple-500" />
              </div>
              <div className="text-2xl font-bold">{todayLog?.sleep || 0}h</div>
              <div className="text-sm text-muted-foreground">Sleep Last Night</div>
              <Badge variant="secondary" className="mt-2 text-xs">
                {weeklyAverages.sleep.toFixed(1)}h avg
              </Badge>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-3">
                <Activity className="h-6 w-6 text-green-500" />
              </div>
              <div className="text-2xl font-bold">{todayLog?.activity.duration || 0}m</div>
              <div className="text-sm text-muted-foreground">Activity Today</div>
              <Badge variant="secondary" className="mt-2 text-xs">
                {weeklyAverages.activity.toFixed(0)}m avg
              </Badge>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center mx-auto mb-3">
                <Weight className="h-6 w-6 text-orange-500" />
              </div>
              <div className="text-2xl font-bold">{todayLog?.weight || 0}kg</div>
              <div className="text-sm text-muted-foreground">Current Weight</div>
              <Badge variant="secondary" className="mt-2 text-xs">
                {weeklyAverages.weight.toFixed(1)}kg avg
              </Badge>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Charts Section */}
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }}>
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Droplets className="h-5 w-5 text-blue-500" />
                Water Intake vs Goal
              </CardTitle>
              <CardDescription>Daily hydration tracking with target line</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={waterData}>
                  <defs>
                    <linearGradient id="waterGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Area type="monotone" dataKey="water" stroke="#3b82f6" strokeWidth={3} fill="url(#waterGradient)" />
                  <Line
                    type="monotone"
                    dataKey="goal"
                    stroke="#ef4444"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 }}>
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Moon className="h-5 w-5 text-purple-500" />
                Sleep Quality Trend
              </CardTitle>
              <CardDescription>Sleep hours with optimal range indicator</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={sleepData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="date" />
                  <YAxis domain={[0, 12]} />
                  <Line
                    type="monotone"
                    dataKey="sleep"
                    stroke="#8b5cf6"
                    strokeWidth={3}
                    dot={{ fill: "#8b5cf6", strokeWidth: 2, r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="goal"
                    stroke="#10b981"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Radial Progress and Activity Breakdown */}
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0 }}>
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Today's Goals Progress
              </CardTitle>
              <CardDescription>Circular progress for daily targets</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="80%" data={radialData}>
                  <RadialBar dataKey="value" cornerRadius={10} fill="#8884d8" />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-6 mt-4">
                {radialData.map((item, index) => (
                  <div key={index} className="text-center">
                    <div className="w-4 h-4 rounded-full mx-auto mb-1" style={{ backgroundColor: item.fill }} />
                    <p className="text-xs font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{Math.round(item.value)}%</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}>
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-green-500" />
                Activity Distribution
              </CardTitle>
              <CardDescription>Breakdown of your recent activities</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={activityData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${((percent as number) * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {activityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Health Insights */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}>
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-pink-500" />
              Health Insights & Tips
            </CardTitle>
            <CardDescription>Personalized recommendations based on your data</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              {generateHealthInsights(todayLog, weeklyAverages).map((insight, index) => (
                <div key={index} className="p-4 rounded-lg bg-background/50 border border-border/50">
                  <div className="flex items-center gap-2 mb-2">
                    {insight.icon}
                    <h4 className="font-medium text-sm">{insight.title}</h4>
                  </div>
                  <p className="text-xs text-muted-foreground">{insight.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

// Helper functions
function calculateStreak(logs: any[], metric: string, threshold: number): number {
  console.log("EnhancedDashboard Debug - calculateStreak called:", {
    logsLength: logs.length,
    metric,
    threshold,
    sampleLog: logs[0]
  })

  let streak = 0
  for (const log of logs) {
    let value = 0
    if (metric === "water") value = log.water
    else if (metric === "sleep") value = log.sleep
    else if (metric === "activity") value = log.activity.duration

    if (value >= threshold) {
      streak++
    } else {
      break
    }
  }
  return streak
}

function calculateHealthScore(todayLog: any): number {
  console.log("EnhancedDashboard Debug - calculateHealthScore called:", {
    todayLogExists: !!todayLog,
    todayLog: todayLog
  })

  if (!todayLog) {
    console.log("EnhancedDashboard Debug - No today log found, returning 0")
    return 0
  }

  let score = 0
  const maxScore = 100

  // Water score (30 points max)
  const waterScore = Math.min((todayLog.water / 2.5) * 30, 30)
  score += waterScore

  // Sleep score (35 points max)
  const sleepScore = Math.min((todayLog.sleep / 8) * 35, 35)
  score += sleepScore

  // Activity score (25 points max)
  const activityScore = Math.min((todayLog.activity.duration / 30) * 25, 25)
  score += activityScore

  // Meals score (10 points max)
  const mealsScore = Math.min((todayLog.meals.length / 3) * 10, 10)
  score += mealsScore

  return Math.round(score)
}

function calculateWeeklyAverages(logs: any[]) {
  console.log("EnhancedDashboard Debug - calculateWeeklyAverages called:", {
    logsLength: logs.length,
    logsSample: logs[0]
  })

  if (logs.length === 0) {
    console.log("EnhancedDashboard Debug - No logs for weekly averages, returning zeros")
    return { water: 0, sleep: 0, activity: 0, weight: 0 }
  }

  const totals = logs.reduce(
    (acc, log) => ({
      water: acc.water + log.water,
      sleep: acc.sleep + log.sleep,
      activity: acc.activity + log.activity.duration,
      weight: acc.weight + log.weight,
    }),
    { water: 0, sleep: 0, activity: 0, weight: 0 },
  )

  return {
    water: totals.water / logs.length,
    sleep: totals.sleep / logs.length,
    activity: totals.activity / logs.length,
    weight: totals.weight / logs.length,
  }
}

function generateHealthInsights(todayLog: any, averages: any) {
  console.log("EnhancedDashboard Debug - generateHealthInsights called:", {
    todayLogExists: !!todayLog,
    averages: averages
  })

  const insights = []

  if (!todayLog) {
    return [
      {
        icon: <Calendar className="h-4 w-4 text-blue-500" />,
        title: "Start Tracking",
        description: "Log your first day of health data to get personalized insights!",
      },
    ]
  }

  if (todayLog.water < 2.0) {
    insights.push({
      icon: <Droplets className="h-4 w-4 text-blue-500" />,
      title: "Hydration Boost",
      description: "Try to drink more water throughout the day. Aim for 8 glasses!",
    })
  }

  if (todayLog.sleep < 7) {
    insights.push({
      icon: <Moon className="h-4 w-4 text-purple-500" />,
      title: "Sleep More",
      description: "Getting 7-9 hours of sleep improves focus and recovery.",
    })
  }

  if (todayLog.activity.duration < 30) {
    insights.push({
      icon: <Activity className="h-4 w-4 text-green-500" />,
      title: "Move More",
      description: "Try to get at least 30 minutes of activity daily for better health.",
    })
  }

  if (insights.length === 0) {
    insights.push({
      icon: <Heart className="h-4 w-4 text-red-500" />,
      title: "Great Job!",
      description: "You're meeting your health goals. Keep up the excellent work!",
    })
  }

  return insights
}
