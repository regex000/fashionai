"use client"

import { useEffect, useState } from "react"
import { Sparkles, RefreshCw } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

interface LifestyleItem {
  id: string
  title: string
  category: string
  content: string
  color: "accent" | "primary"
}

export default function LifestyleGrid() {
  const [items, setItems] = useState<LifestyleItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [refreshingId, setRefreshingId] = useState<string | null>(null)
  const { toast } = useToast()

  useEffect(() => {
    const fetchLifestyle = async () => {
      try {
        const response = await fetch("/api/lifestyle")
        if (response.ok) {
          const data = await response.json()
          setItems(data.items)
        }
      } catch (error) {
        console.error("Error fetching lifestyle:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchLifestyle()
  }, [])

  const handleRefreshContent = async (item: LifestyleItem, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setRefreshingId(item.id)
    try {
      const response = await fetch("/api/generate-lifestyle-content", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: item.title,
          category: item.category,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to generate content")
      }

      const data = await response.json()

      if (data.success && data.content) {
        setItems(
          items.map((i) =>
            i.id === item.id ? { ...i, content: data.content } : i
          )
        )
        toast({
          title: "Content Refreshed",
          description: "Lifestyle tip has been updated with AI-generated content.",
        })
      }
    } catch (error) {
      console.error("Error refreshing content:", error)
      toast({
        title: "Error",
        description: "Failed to refresh content. Please try again.",
        variant: "destructive",
      })
    } finally {
      setRefreshingId(null)
    }
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="glass rounded-lg p-8 animate-pulse">
            <div className="h-6 bg-muted rounded w-1/2 mb-4"></div>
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
      {items.map((item) => (
        <Link
          key={item.id}
          href={`/lifestyle/${item.id}`}
          className="block"
        >
          <div className="glass rounded-lg p-8 hover:border-accent/50 transition-all duration-300 cursor-pointer group h-full flex flex-col">
            <div className="flex items-start gap-4 mb-4">
              <div className={`p-3 rounded-lg ${item.color === "accent" ? "bg-accent/20" : "bg-primary/20"}`}>
                <Sparkles className={`w-6 h-6 ${item.color === "accent" ? "text-accent" : "text-primary"}`} />
              </div>
              <div className="flex-1">
                <p
                  className={`text-xs font-light tracking-widest ${item.color === "accent" ? "text-accent" : "text-primary"}`}
                >
                  {item.category}
                </p>
                <h3 className="text-xl font-light tracking-wide mt-1">{item.title}</h3>
              </div>
            </div>
            <p className="text-sm text-muted-foreground font-light leading-relaxed flex-1">{item.content}</p>
            
            <div className="flex items-center gap-2 pt-4 border-t border-border/30 mt-6">
              <button
                onClick={(e) => handleRefreshContent(item, e)}
                disabled={refreshingId === item.id}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-accent/20 text-accent hover:bg-accent/30 transition-all font-light text-xs disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw className={`w-3 h-3 ${refreshingId === item.id ? "animate-spin" : ""}`} />
                {refreshingId === item.id ? "Updating..." : "Refresh"}
              </button>
              <span className="inline-block ml-auto text-xs text-primary tracking-wide group-hover:translate-x-1 transition-transform">
                Learn More →
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
