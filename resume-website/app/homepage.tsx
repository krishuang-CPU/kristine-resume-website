"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, ArrowRight, Mail, Linkedin, MessageCircle } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface HomepageProps {
  onNavigateToResume: () => void
  onNavigateToPortfolio: () => void // New: Prop for navigating to portfolio
}

export default function Homepage({ onNavigateToResume, onNavigateToPortfolio }: HomepageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

  const triggerConfetti = () => {
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 3000) // Hide confetti after 3 seconds
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-purple-400 via-blue-400 to-cyan-300 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-white/20 rounded-full blur-lg"></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
      </div>

      {/* Header Navigation */}
      <nav className="relative z-10 flex items-center justify-between p-6 lg:px-12">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/20"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </Button>
          <h1 className="text-xl font-bold text-white">Kristine</h1>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          <a href="#home" className="text-white/80 hover:text-white transition-colors flex items-center">
            HOME
          </a>
        </div>

        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" className="text-white hover:bg-white/20"></Button>
          <Button variant="ghost" size="sm" className="text-white hover:bg-white/20"></Button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-20 left-6 right-6 bg-white/90 backdrop-blur-sm rounded-lg p-4 z-20 md:hidden">
          <div className="space-y-3">
            <a href="#home" className="block text-gray-800 hover:text-purple-600 transition-colors">
              Home
            </a>
            <a href="#about" className="block text-gray-800 hover:text-purple-600 transition-colors">
              About
            </a>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center flex-grow px-6 lg:px-12 py-8">
        {/* Profile Image */}
        <div className="mb-8 lg:mb-0 lg:mr-16">
          <div className="relative">
            <div
              className="w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-8 border-white/30 shadow-2xl"
              onClick={triggerConfetti}
            >
              <Image
                src="/kristine-headshot-homepage.jpeg"
                alt="Kristine Huang"
                width={384}
                height={384}
                className="w-full h-full object-cover"
              />
              {/* Confetti Animation */}
              {showConfetti && (
                <div className="absolute inset-0 pointer-events-none z-50">
                  {[...Array(60)].map((_, i) => {
                    const angle = (i * 360) / 60 // Distribute evenly in a circle
                    const distance = 50 + Math.random() * 200 // Random distance from center
                    const colors = [
                      "#ff6b6b",
                      "#4ecdc4",
                      "#45b7d1",
                      "#96ceb4",
                      "#feca57",
                      "#ff9ff3",
                      "#54a0ff",
                      "#5f27cd",
                      "#00d2d3",
                      "#ff9f43",
                      "#10ac84",
                      "#ee5a24",
                    ]

                    return (
                      <div
                        key={i}
                        className="absolute"
                        style={{
                          left: "50%",
                          top: "50%",
                          transform: "translate(-50%, -50%)",
                          animation: `confetti-spread-${i} 2s ease-out forwards`,
                        }}
                      >
                        <div
                          className="w-3 h-8 rounded-sm"
                          style={{
                            backgroundColor: colors[Math.floor(Math.random() * colors.length)],
                            transform: `rotate(${Math.random() * 360}deg)`,
                            boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                          }}
                        />
                        <style jsx>{`
                          @keyframes confetti-spread-${i} {
                            0% {
                              transform: translate(-50%, -50%) scale(0);
                              opacity: 1;
                            }
                            50% {
                              transform: translate(
                                calc(-50% + ${Math.cos((angle * Math.PI) / 180) * distance}px),
                                calc(-50% + ${Math.sin((angle * Math.PI) / 180) * distance}px)
                              ) scale(1);
                              opacity: 1;
                            }
                            100% {
                              transform: translate(
                                calc(-50% + ${Math.cos((angle * Math.PI) / 180) * (distance + 100)}px),
                                calc(-50% + ${Math.sin((angle * Math.PI) / 180) * (distance + 100)}px + 100px)
                              ) scale(0.5) rotate(720deg);
                              opacity: 0;
                            }
                          }
                        `}</style>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
            {/* Decorative circle */}
          </div>
        </div>

        {/* Welcome Text */}
        <div className="text-center lg:text-left max-w-2xl">
          <h1 className="text-6xl lg:text-8xl font-bold text-white mb-4 leading-tight">Welcome</h1>
          <h2 className="text-3xl lg:text-4xl text-white/90 mb-8">to my space!</h2>
          <p className="text-lg text-white/80 mb-8 leading-relaxed max-w-lg">
            Hi, I'm Kristine! a marketing professional driven by passion for building iconic hospitality and luxury
            brands over the past 10+ years. Curious about my path, skillset, and creative pursuits? Come explore!
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col gap-4 justify-center lg:justify-start">
            <Button
              onClick={onNavigateToResume}
              className="bg-white text-purple-600 hover:bg-white/90 px-8 py-3 text-lg font-semibold rounded-full shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              View My Resume
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>

            <Button
              onClick={onNavigateToPortfolio}
              className="bg-purple-500 text-white hover:bg-purple-600 px-8 py-3 text-lg font-semibold rounded-full shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              MY PORTFOLIO
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-purple-600 px-8 py-3 text-lg font-semibold rounded-full bg-transparent"
                  >
                    <Mail className="w-5 h-5 mr-2" />
                    Contact Me
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>kristine.hx@outlook.com</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white/10 backdrop-blur-sm border-t border-white/20 mt-auto">
        <div className="flex items-center justify-between px-6 lg:px-12 py-4">
          <div className="flex items-center space-x-8"></div>

          {/* Brand/Logo area */}
          <div className="flex items-center space-x-2">
            <div className="text-white font-bold text-xl">KH</div>
            <div className="text-white/60 text-sm">Portfolio</div>
          </div>

          {/* Social Links */}
          <div className="hidden sm:flex items-center space-x-4">
            <a href="https://www.linkedin.com/in/kristine-huang-xinxin" target="_blank" rel="noopener noreferrer">
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                <Linkedin className="w-5 h-5" />
              </Button>
            </a>
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
              <MessageCircle className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
