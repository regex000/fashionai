"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Navigation from "@/components/navigation"
import { Calendar, MapPin, ArrowLeft } from "lucide-react"
import Link from "next/link"

interface FashionWeek {
  id: string
  name: string
  location: string
  date: string
  type: "International" | "Local"
  description: string
}

export default function FashionWeekDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [week, setWeek] = useState<FashionWeek | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchWeeks = async () => {
      try {
        const response = await fetch("/api/fashion-weeks")
        if (response.ok) {
          const data = await response.json()
          const foundWeek = data.weeks.find((w: FashionWeek) => w.id === params.id)
          if (foundWeek) {
            setWeek(foundWeek)
          }
        }
      } catch (error) {
        console.error("Error fetching fashion week:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchWeeks()
  }, [params.id])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
        <Navigation />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="animate-pulse space-y-6">
            <div className="h-12 bg-muted rounded w-1/2"></div>
            <div className="h-6 bg-muted rounded w-1/3"></div>
            <div className="h-40 bg-muted rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  if (!week) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
        <Navigation />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-3xl font-light tracking-tight mb-4">Fashion Week Not Found</h1>
            <Link href="/fashion-week" className="text-primary hover:text-accent transition-colors">
              ← Back to Fashion Weeks
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const eventDate = new Date(week.date)
  const formattedDate = eventDate.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <Navigation />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Link
          href="/fashion-week"
          className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Fashion Weeks
        </Link>

        <div className="glass rounded-lg p-8 md:p-12">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span
                className={`px-4 py-2 rounded-full text-xs font-light tracking-wide ${
                  week.type === "International" ? "bg-primary/20 text-primary" : "bg-accent/20 text-accent"
                }`}
              >
                {week.type}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-light tracking-tight mb-6">{week.name}</h1>
          </div>

          <div className="space-y-6 mb-8">
            <div className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
              <div>
                <p className="text-sm text-muted-foreground font-light mb-1">Location</p>
                <p className="text-lg font-light">{week.location}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Calendar className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
              <div>
                <p className="text-sm text-muted-foreground font-light mb-1">Date</p>
                <p className="text-lg font-light">{formattedDate}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-border/30 pt-8">
            <h2 className="text-2xl font-light tracking-wide mb-4">About This Event</h2>
            <p className="text-muted-foreground font-light leading-relaxed mb-6">{week.description}</p>

            <div className="bg-accent/10 rounded-lg p-6 mb-8">
              <h3 className="font-light text-lg mb-3">Event Highlights</h3>
              <ul className="space-y-2 text-sm font-light text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                  Exclusive designer collections
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                  Runway shows and presentations
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                  Industry networking opportunities
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                  Fashion trend insights
                </li>
              </ul>
            </div>

            <button className="w-full md:w-auto px-8 py-3 bg-primary text-primary-foreground rounded-lg font-light tracking-wide hover:bg-primary/90 transition-colors">
              Learn More & Register
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
