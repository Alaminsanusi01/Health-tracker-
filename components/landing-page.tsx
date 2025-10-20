"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Heart,
  Droplets,
  Moon,
  Activity,
  BarChart3,
  Zap,
  Shield,
  Smartphone,
  Brain,
  Target,
  Award,
  ArrowRight,
  Play,
  Star,
  Users,
  TrendingUp,
  Clock,
} from "lucide-react"

interface LandingPageProps {
  onGetStarted: () => void
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const features = [
    {
      icon: <Droplets className="h-6 w-6 text-blue-500" />,
      title: "Water Tracking",
      description: "Monitor your daily hydration with smart reminders and progress visualization.",
    },
    {
      icon: <Moon className="h-6 w-6 text-purple-500" />,
      title: "Sleep Analysis",
      description: "Track sleep patterns and get insights for better rest and recovery.",
    },
    {
      icon: <Activity className="h-6 w-6 text-green-500" />,
      title: "Activity Logging",
      description: "Log 80+ activities across 8 categories from fitness to creative pursuits.",
    },
    {
      icon: <Brain className="h-6 w-6 text-pink-500" />,
      title: "Mood & Wellness",
      description: "Track your mental health with mood, energy, and stress level monitoring.",
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-orange-500" />,
      title: "Smart Analytics",
      description: "Beautiful charts and insights to understand your health trends.",
    },
    {
      icon: <Target className="h-6 w-6 text-red-500" />,
      title: "Goal Setting",
      description: "Set personalized health goals and track your progress with streaks.",
    },
  ]

  const stats = [
    { number: "15+", label: "Health Metrics", icon: <Heart className="h-5 w-5" /> },
    { number: "80+", label: "Activities", icon: <Activity className="h-5 w-5" /> },
    { number: "5", label: "Chart Types", icon: <BarChart3 className="h-5 w-5" /> },
    { number: "100%", label: "Free to Use", icon: <Star className="h-5 w-5" /> },
  ]

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Fitness Enthusiast",
      content:
        "VitaTrack has completely transformed how I monitor my health. The interface is beautiful and so easy to use!",
      rating: 5,
    },
    {
      name: "Mike Rodriguez",
      role: "Busy Professional",
      content: "Finally, a health tracker that doesn't require complicated setup. I can start tracking immediately!",
      rating: 5,
    },
    {
      name: "Emma Thompson",
      role: "Wellness Coach",
      content: "The comprehensive tracking features and beautiful visualizations make this perfect for my clients.",
      rating: 5,
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-purple-500/10 to-pink-500/10" />
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center justify-center gap-3 mb-6"
            >
              <div className="relative">
                <Heart className="h-12 w-12 text-red-500" />
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  className="absolute inset-0 bg-red-500/20 rounded-full blur-xl"
                />
              </div>
              <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
                VitaTrack
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed"
            >
              Your personal health companion that makes wellness tracking{" "}
              <span className="text-primary font-semibold">effortless</span> and{" "}
              <span className="text-purple-500 font-semibold">beautiful</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            >
              <Button
                onClick={onGetStarted}
                size="lg"
                className="glass-button-primary px-8 py-6 text-lg group relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity"
                  layoutId="button-bg"
                />
                <span className="relative z-10 flex items-center gap-2">
                  Start Tracking Now
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>

              <Button variant="outline" size="lg" className="glass-button px-8 py-6 text-lg group bg-transparent">
                <Play className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                Watch Demo
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <Badge variant="secondary" className="glass-card px-4 py-2">
                <Shield className="h-4 w-4 mr-2" />
                No Login Required
              </Badge>
              <Badge variant="secondary" className="glass-card px-4 py-2">
                <Smartphone className="h-4 w-4 mr-2" />
                Mobile Friendly
              </Badge>
              <Badge variant="secondary" className="glass-card px-4 py-2">
                <Zap className="h-4 w-4 mr-2" />
                Instant Access
              </Badge>
            </motion.div>
          </div>
        </div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
          className="absolute top-20 left-10 opacity-20"
        >
          <Droplets className="h-16 w-16 text-blue-500" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
          className="absolute top-40 right-20 opacity-20"
        >
          <Activity className="h-12 w-12 text-green-500" />
        </motion.div>
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, delay: 2 }}
          className="absolute bottom-40 left-20 opacity-20"
        >
          <Moon className="h-14 w-14 text-purple-500" />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="glass-card text-center p-6 hover:scale-105 transition-transform">
                  <CardContent className="p-0">
                    <div className="flex justify-center mb-3 text-primary">{stat.icon}</div>
                    <div className="text-3xl font-bold mb-2">{stat.number}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Everything You Need for Wellness</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive health tracking with beautiful visualizations and smart insights
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="glass-card p-6 h-full hover:scale-105 transition-all duration-300 group">
                  <CardContent className="p-0">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-background/50 group-hover:scale-110 transition-transform">
                        {feature.icon}
                      </div>
                      <h3 className="text-xl font-semibold">{feature.title}</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gradient-to-r from-primary/5 to-purple-500/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Get Started in Seconds</h2>
            <p className="text-xl text-muted-foreground">No signup, no hassle - just pure health tracking</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Click Start",
                description: "No registration needed. Click the button and you're ready to go!",
                icon: <ArrowRight className="h-8 w-8" />,
              },
              {
                step: "02",
                title: "Track Health",
                description: "Log your daily metrics across 5 comprehensive categories.",
                icon: <Heart className="h-8 w-8" />,
              },
              {
                step: "03",
                title: "See Progress",
                description: "Beautiful charts and insights help you understand your health trends.",
                icon: <TrendingUp className="h-8 w-8" />,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="relative mb-6">
                  <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-primary to-purple-500 flex items-center justify-center text-white mb-4">
                    {item.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-background border-2 border-primary rounded-full flex items-center justify-center text-sm font-bold text-primary">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Loved by Health Enthusiasts</h2>
            <p className="text-xl text-muted-foreground">See what our users are saying</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="glass-card p-6 h-full">
                  <CardContent className="p-0">
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4 italic">"{testimonial.content}"</p>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 via-purple-500/10 to-pink-500/10">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your{" "}
              <span className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                Health Journey?
              </span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of users who are already tracking their way to better health
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                onClick={onGetStarted}
                size="lg"
                className="glass-button-primary px-12 py-6 text-xl group relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity"
                  layoutId="cta-button-bg"
                />
                <span className="relative z-10 flex items-center gap-2">
                  Start Your Journey
                  <Heart className="h-6 w-6 group-hover:scale-110 transition-transform" />
                </span>
              </Button>
            </div>

            <div className="flex justify-center items-center gap-6 mt-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>2 minutes to get started</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span>10,000+ happy users</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4" />
                <span>100% free forever</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <Heart className="h-8 w-8 text-red-500" />
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                VitaTrack
              </span>
            </div>
            <div className="text-muted-foreground text-center md:text-right">
              <p>© 2024 VitaTrack. Made with ❤️ for your health journey.</p>
              <p className="text-sm mt-1">No data collection. Your privacy is our priority.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
