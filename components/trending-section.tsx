"use client"

import { useState, useEffect } from "react"
import { Flame, RefreshCw } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

interface TrendingItem {
  id: string
  title: string
  description: string
  image: string
  category: string
  views: number
}

export default function TrendingSection() {
  const [trending, setTrending] = useState<TrendingItem[]>([])
  const [loading, setLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const { toast } = useToast()

  const fetchTrending = async () => {
    try {
      const response = await fetch("/api/trending")
      const data = await response.json()
      setTrending(data)
    } catch (error) {
      console.error("Error fetching trending:", error)
      toast({
        title: "Error",
        description: "Failed to load trending items",
        variant: "destructive",
      })
    }
  }

  useEffect(() => {
    const loadTrending = async () => {
      await fetchTrending()
      setLoading(false)
    }

    loadTrending()
  }, [])

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await fetchTrending()
    setIsRefreshing(false)
    toast({
      title: "Refreshed",
      description: "Trending items have been updated",
    })
  }

  if (loading) {
    return (
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-64 glass rounded-xl animate-pulse"></div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 border-b border-border/30">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Flame className="w-6 h-6 text-accent" />
            <div>
              <h2 className="text-3xl font-light tracking-tight elegant-text">Trending Now</h2>
              <p className="text-sm text-muted-foreground font-light">Most viewed fashion insights this week</p>
            </div>
          </div>
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-2 px-4 py-2 bg-accent/20 text-accent hover:bg-accent/30 transition-all font-light rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`} />
            {isRefreshing ? "Updating..." : "Refresh"}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trending.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg mb-4 h-56 bg-gradient-to-br from-secondary/20 to-primary/10">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-light tracking-widest text-accent/70 uppercase">{item.category}</span>
                  <span className="text-xs text-muted-foreground font-light">{item.views.toLocaleString()} views</span>
                </div>
                <h3 className="text-sm font-light tracking-tight line-clamp-2 group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-muted-foreground font-light line-clamp-2">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
