"use client"

import { useEffect, useState } from "react"
import { RefreshCw } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

interface Magazine {
  id: string
  title: string
  image: string
  region: string
  type: "free" | "paid"
  description: string
}

export default function MagazineGrid() {
  const [magazines, setMagazines] = useState<Magazine[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [refreshingId, setRefreshingId] = useState<string | null>(null)
  const { toast } = useToast()

  useEffect(() => {
    const fetchMagazines = async () => {
      try {
        const response = await fetch("/api/magazines")
        if (response.ok) {
          const data = await response.json()
          setMagazines(data.magazines)
        }
      } catch (error) {
        console.error("Error fetching magazines:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchMagazines()
  }, [])

  const handleRefreshDescription = async (magazine: Magazine) => {
    setRefreshingId(magazine.id)
    try {
      const response = await fetch("/api/generate-magazine-description", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: magazine.title,
          region: magazine.region,
          type: magazine.type,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to generate description")
      }

      const data = await response.json()

      if (data.success && data.description) {
        setMagazines(
          magazines.map((mag) =>
            mag.id === magazine.id ? { ...mag, description: data.description } : mag
          )
        )
        toast({
          title: "Description Updated",
          description: "Magazine description has been refreshed with AI-generated content.",
        })
      }
    } catch (error) {
      console.error("Error refreshing description:", error)
      toast({
        title: "Error",
        description: "Failed to refresh magazine description. Please try again.",
        variant: "destructive",
      })
    } finally {
      setRefreshingId(null)
    }
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="glass rounded-lg overflow-hidden animate-pulse">
            <div className="w-full h-64 bg-muted"></div>
            <div className="p-6 space-y-3">
              <div className="h-4 bg-muted rounded"></div>
              <div className="h-3 bg-muted rounded w-3/4"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {magazines.map((mag) => (
        <div
          key={mag.id}
          className="glass rounded-lg overflow-hidden hover:border-accent/50 transition-all duration-300 group"
        >
          <div className="w-full h-64 bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center relative overflow-hidden">
            <img
              src={mag.image}
              alt={mag.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
          </div>
          <div className="p-6">
            <div className="flex justify-between items-start mb-3">
              <h3 className="font-light tracking-wide text-lg">{mag.title}</h3>
              <span
                className={`px-3 py-1 text-xs rounded-full font-light tracking-wide ${
                  mag.type === "free" ? "bg-accent/20 text-accent" : "bg-primary/20 text-primary"
                }`}
              >
                {mag.type === "free" ? "Free" : "Premium"}
              </span>
            </div>
            <p className="text-sm text-muted-foreground font-light leading-relaxed mb-4">{mag.description}</p>
            
            <div className="flex items-center gap-2 pt-4 border-t border-border/30">
              <button
                onClick={() => handleRefreshDescription(mag)}
                disabled={refreshingId === mag.id}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-accent/20 text-accent hover:bg-accent/30 transition-all font-light text-xs disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw className={`w-3 h-3 ${refreshingId === mag.id ? "animate-spin" : ""}`} />
                {refreshingId === mag.id ? "Updating..." : "Refresh"}
              </button>
              <Link
                href={`/magazine/${mag.id}`}
                className="inline-block ml-auto text-xs text-primary tracking-widest cursor-pointer hover:text-accent transition-colors"
              >
                View →
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
