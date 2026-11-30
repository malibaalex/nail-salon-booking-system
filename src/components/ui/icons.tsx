"use client"

import {
  Asterisk as LucideAsterisk,
  Eye,
  EyeOff,
  LayoutGrid,
  Moon,
  Sun,
} from "lucide-react"

type IconProps = { size?: number; strokeWidth?: number; className?: string }

export const Asterisk = ({
  size = 28,
  strokeWidth = 3,
  className,
}: IconProps) => (
  <LucideAsterisk
    size={size}
    strokeWidth={strokeWidth}
    className={className}
    aria-hidden="true"
  />
)

export { Eye, EyeOff, Sun, Moon }

export const Grid = ({
  size = 18,
  strokeWidth = 1.8,
  className,
}: IconProps) => (
  <LayoutGrid
    size={size}
    strokeWidth={strokeWidth}
    className={className}
    aria-hidden="true"
  />
)
