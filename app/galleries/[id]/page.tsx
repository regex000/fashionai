"use client"

import { useEffect, useState } from "react" 
import { useParams } from "next/navigation"
import Navigation from "@/components/navigation"
import { ArrowLeft, Grid3x3, RefreshCw, Search, AlertCircle, Loader } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import Image from "next/image"

interface GalleryItem {
  id: string
  name: string
  description: string
  tags: string[]
  image: string | null
  prompt?: string
}

interface Gallery {
  id: string
  title: string
  description: string
  itemCount: number
  featured: string
  category: string
}

export default function GalleryDetailPage() {
  const params = useParams()
  const [gallery, setGallery] = useState<Gallery | null>(null)
  const [items, setItems] = useState<GalleryItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingItems, setIsLoadingItems] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [generatingImages, setGeneratingImages] = useState<Set<string>>(new Set())
  const { toast } = useToast()

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const response = await fetch("/api/galleries")
        if (response.ok) {
          const galleries = await response.json()
          const foundGallery = galleries.find((g: Gallery) => g.id === params.id)
          if (foundGallery) {
            setGallery(foundGallery)
            await loadGalleryItems(foundGallery)
          }
        }
      } catch (error) {
        console.error("Error fetching gallery:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchGallery()
  }, [params.id])

  const loadGalleryItems = async (gal: Gallery) => {
    setIsLoadingItems(true)
    try {
      const response = await fetch("/api/gallery-items", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          category: gal.category,
          title: gal.title,
          itemCount: gal.itemCount,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          setItems(data.items)
        }
      }
    } catch (error) {
      console.error("Error loading gallery items:", error)
      toast({
        title: "Error",
        description: "Failed to load gallery items",
        variant: "destructive",
      })
    } finally {
      setIsLoadingItems(false)
    }
  }

  const generateImageForItem = async (item: GalleryItem) => {
    if (!item.name) return

    setGeneratingImages((prev) => new Set(prev).add(item.id))

    try {
      const response = await fetch("/api/generate-image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: `fashion ${item.name}`,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        if (data.imageUrl) {
          // Update the item with the generated image
          setItems((prevItems) =>
            prevItems.map((i) =>
              i.id === item.id ? { ...i, image: data.imageUrl } : i
            )
          )
          toast({
            title: "Image Generated",
            description: `Image for ${item.name} has been generated`,
          })
        }
      } else {
        toast({
          title: "Error",
          description: "Failed to generate image",
          variant: "destructive",
        })
      }
    } catch (error: any) {
      console.error(`Error generating image for ${item.name}:`, error)
      toast({
        title: "Error",
        description: "Failed to generate image",
        variant: "destructive",
      })
    } finally {
      setGeneratingImages((prev) => {
        const newSet = new Set(prev)
        newSet.delete(item.id)
        return newSet
      })
    }
  }

  const handleRefreshItems = async () => {
    if (!gallery) return
    setItems([])
    await loadGalleryItems(gallery)
    toast({
      title: "Gallery Refreshed",
      description: "Gallery items have been regenerated",
    })
  }

  const allTags = Array.from(new Set(items.flatMap((item) => item.tags)))

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesTag = !selectedTag || item.tags.includes(selectedTag)
    return matchesSearch && matchesTag
  })

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="animate-pulse space-y-6">
            <div className="h-12 bg-muted rounded w-1/2"></div>
            <div className="h-6 bg-muted rounded w-1/3"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-64 bg-muted rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!gallery) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-3xl font-light tracking-tight mb-4">Gallery Not Found</h1>
            <Link href="/" className="text-primary hover:text-accent transition-colors">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="mb-12">
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="text-sm text-accent font-light tracking-widest mb-2">{gallery.category}</p>
              <h1 className="text-4xl md:text-5xl font-light tracking-tight mb-4">{gallery.title}</h1>
              <p className="text-lg text-muted-foreground font-light">{gallery.description}</p>
            </div>
            <button
              onClick={handleRefreshItems}
              disabled={isLoadingItems}
              className="flex items-center gap-2 px-4 py-2 bg-accent/20 text-accent hover:bg-accent/30 transition-all font-light rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <RefreshCw className={`w-4 h-4 ${isLoadingItems ? "animate-spin" : ""}`} />
              {isLoadingItems ? "Refreshing..." : "Refresh"}
            </button>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground font-light">
            <Grid3x3 className="w-4 h-4" />
            <span>{filteredItems.length} items</span>
          </div>
        </div>

        <div className="glass rounded-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-background border border-border/30 rounded-lg font-light focus:outline-none focus:border-accent/50"
              />
            </div>
          </div>

          {allTags.length > 0 && (
            <div className="mt-4">
              <p className="text-xs text-muted-foreground font-light mb-3">Filter by tags:</p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedTag(null)}
                  className={`px-3 py-1 rounded-full text-xs font-light transition-all ${
                    selectedTag === null
                      ? "bg-accent text-accent-foreground"
                      : "bg-accent/20 text-accent hover:bg-accent/30"
                  }`}
                >
                  All
                </button>
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={`px-3 py-1 rounded-full text-xs font-light transition-all ${
                      selectedTag === tag
                        ? "bg-accent text-accent-foreground"
                        : "bg-accent/20 text-accent hover:bg-accent/30"
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {isLoadingItems ? (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="glass rounded-lg overflow-hidden animate-pulse">
                <div className="w-full h-64 bg-muted"></div>
                <div className="p-4 space-y-2">
                  <div className="h-4 bg-muted rounded w-3/4"></div>
                  <div className="h-3 bg-muted rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="glass rounded-lg overflow-hidden hover:border-accent/50 transition-all duration-300 group cursor-pointer"
              >
                <div className="relative overflow-hidden h-64 bg-gradient-to-br from-accent/10 to-primary/5">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : generatingImages.has(item.id) ? (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-accent/10 to-primary/5">
                      <div className="text-center">
                        <Loader className="w-8 h-8 text-accent animate-spin mx-auto mb-2" />
                        <p className="text-xs text-muted-foreground font-light">Generating...</p>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-accent/10 to-primary/5">
                      <button
                        onClick={() => generateImageForItem(item)}
                        disabled={generatingImages.has(item.id)}
                        className="px-4 py-2 bg-accent/20 text-accent hover:bg-accent/30 rounded text-xs font-light transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Generate Image
                      </button>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-4">
                  <h3 className="font-light tracking-wide mb-2 group-hover:text-accent transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs text-muted-foreground font-light mb-3 line-clamp-2">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs bg-accent/20 text-accent rounded font-light"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground font-light">No items found matching your search</p>
          </div>
        )}
      </div>
    </div>
  )
}
