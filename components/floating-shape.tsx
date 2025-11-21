"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface FloatingShapeProps {
  className?: string
  delay?: number
}

export function FloatingShape({ className, delay = 0 }: FloatingShapeProps) {
  return (
    <motion.div
      className={cn("w-32 h-32 rounded-full bg-primary/10 blur-3xl", className)}
      animate={{
        y: [0, -30, 0],
        scale: [1, 1.1, 1],
        opacity: [0.3, 0.6, 0.3],
      }}
      transition={{
        duration: 6,
        repeat: Number.POSITIVE_INFINITY,
        delay,
        ease: "easeInOut",
      }}
    />
  )
}
