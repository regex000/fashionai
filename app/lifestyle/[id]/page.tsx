"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Navigation from "@/components/navigation"
import { Sparkles, ArrowLeft, RefreshCw } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

interface LifestyleItem {
  id: string
  title: string
  category: string
  content: string
  color: "accent" | "primary"
}

export default function LifestyleDetailPage() {
  const params = useParams()
  const [item, setItem] = useState<LifestyleItem | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch("/api/lifestyle")
        if (response.ok) {
          const data = await response.json()
          const foundItem = data.items.find((i: LifestyleItem) => i.id === params.id)
          if (foundItem) {
            setItem(foundItem)
          }
        }
      } catch (error) {
        console.error("Error fetching lifestyle item:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchItems()
  }, [params.id])

  const handleRefreshContent = async () => {
    if (!item) return
    setIsRefreshing(true)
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
        setItem({ ...item, content: data.content })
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
      setIsRefreshing(false)
    }
  }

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

  if (!item) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
        <Navigation />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-3xl font-light tracking-tight mb-4">Lifestyle Tip Not Found</h1>
            <Link href="/lifestyle" className="text-primary hover:text-accent transition-colors">
              ← Back to Lifestyle
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <Navigation />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Link
          href="/lifestyle"
          className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Lifestyle
        </Link>

        <div className="glass rounded-lg p-8 md:p-12">
          <div className="flex items-start gap-4 mb-8">
            <div className={`p-4 rounded-lg ${item.color === "accent" ? "bg-accent/20" : "bg-primary/20"}`}>
              <Sparkles className={`w-8 h-8 ${item.color === "accent" ? "text-accent" : "text-primary"}`} />
            </div>
            <div>
              <p
                className={`text-xs font-light tracking-widest ${item.color === "accent" ? "text-accent" : "text-primary"}`}
              >
                {item.category}
              </p>
              <h1 className="text-4xl md:text-5xl font-light tracking-tight mt-2">{item.title}</h1>
            </div>
          </div>

          <div className="border-t border-border/30 pt-8 mb-8">
            <p className="text-lg text-muted-foreground font-light leading-relaxed mb-8">{item.content}</p>

            <div className="bg-accent/10 rounded-lg p-6 mb-8">
              <h3 className="font-light text-lg mb-4">Key Takeaways</h3>
              <ul className="space-y-3 text-sm font-light text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0"></span>
                  <span>Apply these tips to your daily fashion routine for immediate results</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0"></span>
                  <span>Experiment with different approaches to find what works best for your style</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0"></span>
                  <span>Remember that fashion is personal - adapt these suggestions to your preferences</span>
                </li>
              </ul>
            </div>

            <div className="bg-primary/10 rounded-lg p-6 mb-8">
              <h3 className="font-light text-lg mb-4">Pro Tips</h3>
              <ul className="space-y-3 text-sm font-light text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                  <span>Invest in quality pieces that align with these principles</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                  <span>Keep a style journal to track what works for you</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                  <span>Follow fashion influencers who embody these lifestyle principles</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleRefreshContent}
                disabled={isRefreshing}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-accent/20 text-accent hover:bg-accent/30 transition-all font-light tracking-wide rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`} />
                {isRefreshing ? "Generating..." : "Generate New Tip"}
              </button>
              <Link
                href="/lifestyle"
                className="flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-lg font-light tracking-wide hover:bg-primary/90 transition-colors"
              >
                Explore More Tips
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
