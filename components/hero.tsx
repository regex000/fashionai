"use client"

import { useEffect, useState } from "react"
import { ChevronRight } from "lucide-react"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      {/* Gradient background elements */}
      <div className="absolute inset-0 -z-10 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-secondary rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <div
        className={`text-center max-w-4xl mx-auto transform transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="mb-6">
          <span className="inline-block px-4 py-2 glass rounded-full text-sm tracking-widest font-light mb-6">
            Welcome to Fashion Intelligence
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tighter mb-6 elegant-text">
          Fashion Meets
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent via-primary to-accent mt-2">
            Artificial Intelligence
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed font-light">
          Discover personalized fashion recommendations powered by AI. From weather-based styles to the latest fashion
          weeks and lifestyle trends.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20">
          <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-300 flex items-center gap-2 font-light tracking-wide group">
            Explore Now
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-8 py-3 border border-border/50 rounded-lg hover:glass transition-all duration-300 font-light tracking-wide">
            Learn More
          </button>
        </div>

        {/* Feature highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20">
          {[
            { icon: "🌤️", label: "Weather Fashion" },
            { icon: "📍", label: "Location Based" },
            { icon: "🤖", label: "AI Powered" },
          ].map((feature, i) => (
            <div
              key={i}
              className={`glass p-6 rounded-lg transform transition-all duration-500 hover:border-accent/50 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="text-3xl mb-3">{feature.icon}</div>
              <p className="text-sm tracking-wide font-light">{feature.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
