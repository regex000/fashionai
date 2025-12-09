"use client"

import { useEffect, useState } from "react"
import { Calendar, MapPin, Loader } from "lucide-react"
import Link from "next/link"

interface FashionWeek {
  id: string
  name: string
  location: string
  date: string
  type: "International" | "Local"
  description: string
}

export default function FashionWeekGrid() {
  const [weeks, setWeeks] = useState<FashionWeek[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [userLocation, setUserLocation] = useState<string>("")
  const [locationError, setLocationError] = useState<string>("")

  useEffect(() => {
    const fetchWeeks = async () => {
      try {
        // Get user's location
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            async (position) => {
              const { latitude, longitude } = position.coords
              console.log(`User location: ${latitude}, ${longitude}`)

              try {
                // Get location name from coordinates
                const locationResponse = await fetch(
                  `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
                )
                const locationData = await locationResponse.json()
                const city = locationData.address?.city || locationData.address?.town || "Your Location"
                const country = locationData.address?.country || ""
                const fullLocation = `${city}, ${country}`.trim()
                
                setUserLocation(fullLocation)
                console.log(`User location name: ${fullLocation}`)

                // Fetch fashion weeks for this location
                const response = await fetch("/api/fashion-weeks", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    latitude,
                    longitude,
                    location: fullLocation,
                  }),
                })

                if (response.ok) {
                  const data = await response.json()
                  setWeeks(data.weeks)
                }
              } catch (error) {
                console.error("Error fetching fashion weeks:", error)
                setLocationError("Failed to load fashion weeks for your location")
              } finally {
                setIsLoading(false)
              }
            },
            (error) => {
              console.error("Geolocation error:", error)
              setLocationError("Please enable location services to see fashion weeks near you")
              setIsLoading(false)
            }
          )
        } else {
          setLocationError("Geolocation is not supported by your browser")
          setIsLoading(false)
        }
      } catch (error) {
        console.error("Error in fashion week grid:", error)
        setLocationError("An error occurred while loading fashion weeks")
        setIsLoading(false)
      }
    }

    fetchWeeks()
  }, [])

  if (isLoading) {
    return (
      <div className="glass rounded-lg p-8 text-center">
        <Loader className="w-8 h-8 text-accent animate-spin mx-auto mb-4" />
        <p className="text-muted-foreground font-light">Getting your location and loading fashion weeks...</p>
      </div>
    )
  }

  if (locationError) {
    return (
      <div className="glass rounded-lg p-8 text-center">
        <p className="text-red-500 font-light mb-4">{locationError}</p>
        <p className="text-muted-foreground text-sm font-light">
          Please enable location services in your browser to see fashion weeks near you.
        </p>
      </div>
    )
  }

  if (weeks.length === 0) {
    return (
      <div className="glass rounded-lg p-8 text-center">
        <p className="text-muted-foreground font-light mb-2">No fashion weeks found near {userLocation}</p>
        <p className="text-sm text-muted-foreground font-light">Check back soon for upcoming events in your area.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="mb-6 p-4 bg-accent/10 rounded-lg border border-accent/20">
        <p className="text-sm text-accent font-light">
          📍 Showing fashion weeks near <span className="font-semibold">{userLocation}</span>
        </p>
      </div>
      {weeks.map((week) => (
        <Link
          key={week.id}
          href={`/fashion-week/${week.id}`}
          className="block"
        >
          <div className="glass rounded-lg p-8 hover:border-accent/50 transition-all duration-300 cursor-pointer group">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="flex-1">
                <h3 className="text-2xl font-light tracking-wide mb-3">{week.name}</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm font-light">{week.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm font-light">{week.date}</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-4 font-light leading-relaxed">{week.description}</p>
              </div>
              <div className="flex items-center gap-4">
                <span
                  className={`px-4 py-2 rounded-full text-xs font-light tracking-wide whitespace-nowrap ${
                    week.type === "International" ? "bg-primary/20 text-primary" : "bg-accent/20 text-accent"
                  }`}
                >
                  {week.type}
                </span>
                <span className="text-primary text-sm font-light tracking-wide group-hover:translate-x-2 transition-transform">
                  Learn More →
                </span>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
