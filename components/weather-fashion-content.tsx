"use client"

import { useEffect, useState } from "react"

interface Recommendation {
  id: string
  title: string
  description: string
  items: string
}

export default function WeatherFashionContent({
  weather,
  location,
}: {
  weather: any
  location: string
}) {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const response = await fetch("/api/weather-fashion", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ weather, location }),
        })

        if (response.ok) {
          const data = await response.json()
          setRecommendations(data.recommendations)
        }
      } catch (error) {
        console.error("Error fetching recommendations:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchRecommendations()
  }, [weather, location])

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="glass rounded-lg p-6 animate-pulse">
            <div className="h-6 bg-muted rounded w-3/4 mb-3"></div>
            <div className="space-y-2">
              <div className="h-4 bg-muted rounded"></div>
              <div className="h-4 bg-muted rounded w-5/6"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {recommendations.map((rec) => (
        <div key={rec.id} className="glass rounded-lg p-6 hover:border-accent/50 transition-all duration-300">
          <h3 className="text-lg font-light tracking-wide mb-2">{rec.title}</h3>
          <p className="text-sm text-muted-foreground font-light mb-3">{rec.description}</p>
          <div className="bg-muted rounded-lg p-3">
            <p className="text-xs text-muted-foreground font-light">{rec.items}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
