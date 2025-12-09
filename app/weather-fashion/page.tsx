"use client"

import Navigation from "@/components/navigation"
import WeatherFashionContent from "@/components/weather-fashion-content"
import { useEffect, useState } from "react"
import { Cloud, CloudRain, Sun } from "lucide-react"

export default function WeatherFashionPage() {
  const [weather, setWeather] = useState<any>(null)
  const [location, setLocation] = useState<string>("")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords
          try {
            const response = await fetch(`/api/weather?lat=${latitude}&lon=${longitude}`)
            if (response.ok) {
              const data = await response.json()
              setWeather(data)
              setLocation(data.location)
            }
          } catch (error) {
            console.error("Error fetching weather:", error)
          } finally {
            setIsLoading(false)
          }
        },
        () => {
          setIsLoading(false)
        },
      )
    }
  }, [])

  const getWeatherIcon = (condition: string) => {
    if (condition?.includes("rain")) return <CloudRain className="w-12 h-12 text-accent" />
    if (condition?.includes("cloud")) return <Cloud className="w-12 h-12 text-primary" />
    return <Sun className="w-12 h-12 text-accent" />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl sm:text-5xl font-light tracking-tight mb-4">Weather-Based Fashion</h1>
        <p className="text-muted-foreground text-lg font-light mb-16">
          Get personalized style recommendations based on your current weather
        </p>

        {isLoading ? (
          <div className="glass rounded-lg p-8 text-center">
            <p className="text-muted-foreground font-light">Loading your weather data...</p>
          </div>
        ) : weather ? (
          <div className="space-y-8">
            <div className="glass rounded-lg p-8">
              <div className="flex items-center gap-6 mb-6">
                <div>{getWeatherIcon(weather.condition)}</div>
                <div>
                  <h2 className="text-3xl font-light tracking-wide">{location}</h2>
                  <p className="text-muted-foreground font-light">
                    {weather.condition} • {weather.temp}°C
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-xs text-muted-foreground font-light">Humidity</p>
                  <p className="text-lg font-light mt-1">{weather.humidity}%</p>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-xs text-muted-foreground font-light">Wind</p>
                  <p className="text-lg font-light mt-1">{weather.wind} km/h</p>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-xs text-muted-foreground font-light">Feels Like</p>
                  <p className="text-lg font-light mt-1">{weather.feelsLike}°C</p>
                </div>
              </div>
            </div>

            <WeatherFashionContent weather={weather} location={location} />
          </div>
        ) : (
          <div className="glass rounded-lg p-8 text-center">
            <p className="text-muted-foreground font-light">
              Enable location services to get weather-based fashion recommendations
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
