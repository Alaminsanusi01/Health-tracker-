"use client"

import type React from "react"

import { motion } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Plus, Minus } from "lucide-react"

interface AnimatedInputProps {
  label: string
  value: number
  onChange: (value: number) => void
  unit: string
  step?: number
  min?: number
  max?: number
  icon?: React.ReactNode
}

export function AnimatedInput({
  label,
  value,
  onChange,
  unit,
  step = 1,
  min = 0,
  max = 100,
  icon,
}: AnimatedInputProps) {
  const handleIncrement = () => {
    if (value < max) onChange(value + step)
  }

  const handleDecrement = () => {
    if (value > min) onChange(value - step)
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 rounded-2xl">
      <div className="flex items-center gap-3 mb-4">
        {icon && <div className="text-primary">{icon}</div>}
        <Label className="text-lg font-semibold">{label}</Label>
      </div>

      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={handleDecrement}
          disabled={value <= min}
          className="rounded-full h-12 w-12 glass-button bg-transparent"
        >
          <Minus className="h-4 w-4" />
        </Button>

        <div className="flex-1 text-center">
          <motion.div
            key={value}
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-3xl font-bold text-primary"
          >
            {value}
          </motion.div>
          <div className="text-sm text-muted-foreground">{unit}</div>
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={handleIncrement}
          disabled={value >= max}
          className="rounded-full h-12 w-12 glass-button"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <Input
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        min={min}
        max={max}
        step={step}
        className="mt-4 text-center text-lg glass-input"
      />
    </motion.div>
  )
}
