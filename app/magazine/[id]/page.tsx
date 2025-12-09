"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Navigation from "@/components/navigation"
import { ArrowLeft, Download, Share2, Bookmark, RefreshCw } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

interface Magazine {
  id: string
  title: string
  image: string
  region: string
  type: "free" | "paid"
  description: string
  price?: number
}

export default function MagazineDetailPage() {
  const params = useParams()
  const magazineId = params.id as string
  const [magazine, setMagazine] = useState<Magazine | null>(null)
  const [loading, setLoading] = useState(true)
  const [bookmarked, setBookmarked] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    const fetchMagazine = async () => {
      try {
        const response = await fetch("/api/magazines")
        const data = await response.json()
        const found = data.magazines.find((m: Magazine) => m.id === magazineId)
        if (found) {
          setMagazine(found)
        }
      } catch (error) {
        console.error("Error fetching magazine:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchMagazine()
  }, [magazineId])

  const handleRefreshDescription = async () => {
    if (!magazine) return

    setRefreshing(true)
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
        setMagazine({
          ...magazine,
          description: data.description,
        })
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
      setRefreshing(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
        <Navigation />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="space-y-8">
            <div className="h-12 bg-gradient-to-r from-accent/20 to-primary/20 rounded-lg animate-pulse"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 h-96 bg-gradient-to-r from-accent/20 to-primary/20 rounded-xl animate-pulse"></div>
              <div className="space-y-4">
                <div className="h-32 bg-gradient-to-r from-accent/20 to-primary/20 rounded animate-pulse"></div>
                <div className="h-32 bg-gradient-to-r from-accent/20 to-primary/20 rounded animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!magazine) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
        <Navigation />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="text-2xl font-light tracking-tight mb-4">Magazine not found</h1>
          <Link href="/magazines" className="text-accent hover:underline">
            Back to magazines
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <Navigation />

      {/* Header */}
      <div className="border-b border-border/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link
            href="/magazines"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8 font-light"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to magazines
          </Link>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-light tracking-widest text-accent uppercase">{magazine.region}</span>
              <span className="text-xs text-muted-foreground">•</span>
              <span
                className={`text-xs font-light tracking-widest ${
                  magazine.type === "free" ? "text-accent" : "text-primary"
                }`}
              >
                {magazine.type === "free" ? "FREE" : "PREMIUM"}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-light tracking-tight elegant-text leading-tight">
              {magazine.title}
            </h1>

            {magazine.price !== undefined && magazine.price > 0 && (
              <p className="text-2xl font-light text-accent">${magazine.price.toFixed(2)}</p>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Magazine Cover */}
          <div className="lg:col-span-2">
            <div className="relative overflow-hidden rounded-2xl aspect-[3/4] bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
              <img
                src={magazine.image}
                alt={magazine.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Description */}
            <div className="glass rounded-lg p-6">
              <h2 className="text-lg font-light tracking-tight mb-4 elegant-text">About</h2>
              <p className="text-sm text-muted-foreground font-light leading-relaxed mb-4">
                {magazine.description}
              </p>
              <button
                onClick={handleRefreshDescription}
                disabled={refreshing}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-accent/20 text-accent hover:bg-accent/30 transition-all font-light text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
                {refreshing ? "Updating..." : "Refresh Description"}
              </button>
            </div>

            {/* Actions */}
            <div className="glass rounded-lg p-6 space-y-3">
              <button className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-accent text-background hover:bg-accent/90 transition-all font-light">
                <Download className="w-4 h-4" />
                {magazine.type === "free" ? "Read Now" : "Subscribe"}
              </button>

              <button className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-secondary/50 text-muted-foreground hover:bg-secondary transition-all font-light">
                <Share2 className="w-4 h-4" />
                Share
              </button>

              <button
                onClick={() => setBookmarked(!bookmarked)}
                className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all font-light ${
                  bookmarked
                    ? "bg-accent/20 text-accent"
                    : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
                }`}
              >
                <Bookmark className={`w-4 h-4 ${bookmarked ? "fill-current" : ""}`} />
                {bookmarked ? "Bookmarked" : "Bookmark"}
              </button>
            </div>

            {/* Info */}
            <div className="glass rounded-lg p-6 space-y-4">
              <div>
                <p className="text-xs text-muted-foreground font-light mb-1">REGION</p>
                <p className="text-sm font-light">{magazine.region}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-light mb-1">TYPE</p>
                <p className="text-sm font-light capitalize">{magazine.type}</p>
              </div>
              {magazine.price !== undefined && (
                <div>
                  <p className="text-xs text-muted-foreground font-light mb-1">PRICE</p>
                  <p className="text-sm font-light">
                    {magazine.price === 0 ? "Free" : `$${magazine.price.toFixed(2)}`}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Magazine Content Preview */}
        <div className="mt-16 pt-16 border-t border-border/30">
          <h2 className="text-2xl font-light tracking-tight mb-8 elegant-text">Latest Issue</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="glass rounded-lg overflow-hidden hover:border-accent/50 transition-all">
                <div className="w-full h-48 bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
                  <img
                    src={magazine.image}
                    alt={`Article ${item}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-light tracking-tight mb-2">Featured Article {item}</h3>
                  <p className="text-sm text-muted-foreground font-light line-clamp-2">
                    Discover the latest trends and insights from {magazine.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
