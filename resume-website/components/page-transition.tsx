"use client"

import { type ReactNode, useEffect, useState } from "react"

interface PageTransitionProps {
  children: ReactNode
  isLoading?: boolean
}

export default function PageTransition({ children, isLoading = false }: PageTransitionProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (!isLoading) {
      const timer = setTimeout(() => {
        setIsVisible(true)
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [isLoading])

  return (
    <div
      className={`transition-all duration-500 ease-in-out ${
        isVisible && !isLoading ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      {children}
    </div>
  )
}
