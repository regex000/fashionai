"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight, Loader } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface CuratedCollection {
  id: string
  title: string
  description: string
  itemCount: number
  category: string
  featured: string
  color: string
  tags: string[]
  aiDescription?: string
}

export default function CuratedCollections() {
  const [collections, setCollections] = useState<CuratedCollection[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [source, setSource] = useState<"ai" | "mock">("mock")
  const { toast } = useToast()

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        const response = await fetch("/api/curated-collections")
        if (response.ok) {
          const data = await response.json()
          setCollections(data.collections)
          setSource(data.source)

          if (data.source === "ai") {
            toast({
              title: "Collections Loaded",
              description: "AI-generated descriptions loaded successfully",
            })
          } else {
            toast({
              title: "Collections Loaded",
              description: "Using cached collection data",
            })
          }
        }
      } catch (error) {
        console.error("Error fetching collections:", error)
        toast({
          title: "Error",
          description: "Failed to load collections",
          variant: "destructive",
        })
      } finally {
        setIsLoading(false)
      }
    }

    fetchCollections()
  }, [toast])

  if (isLoading) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4">
              Curated Collections
            </h2>
            <p className="text-lg text-muted-foreground font-light">
              Explore our handpicked fashion galleries and lifestyle collections
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="glass rounded-lg overflow-hidden animate-pulse">
                <div className="h-64 bg-muted"></div>
                <div className="p-6 space-y-3">
                  <div className="h-6 bg-muted rounded w-3/4"></div>
                  <div className="h-4 bg-muted rounded w-full"></div>
                  <div className="h-4 bg-muted rounded w-2/3"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4">
            Curated Collections
          </h2>
          <p className="text-lg text-muted-foreground font-light">
            Explore our handpicked fashion galleries and lifestyle collections
          </p>
          {source === "ai" && (
            <p className="text-xs text-accent mt-2 font-light">
              ✨ AI-powered descriptions
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              href={`/galleries/${collection.id}`}
              className="group"
            >
              <div className="glass rounded-lg overflow-hidden hover:border-accent/50 transition-all duration-300 h-full flex flex-col">
                {/* Image Section */}
                <div className="relative overflow-hidden h-64 bg-gradient-to-br from-accent/10 to-primary/5">
                  <img
                    src={collection.featured}
                    alt={collection.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

                  {/* Item Count Badge */}
                  <div className="absolute bottom-4 right-4 bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
                    <p className="text-sm font-light text-white">
                      {collection.itemCount} items
                    </p>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs text-accent font-light tracking-widest mb-2 uppercase">
                    {collection.category}
                  </p>
                  <h3 className="text-2xl font-light tracking-tight mb-3 group-hover:text-accent transition-colors">
                    {collection.title}
                  </h3>

                  {/* AI Description or Mock Description */}
                  <p className="text-sm text-muted-foreground font-light mb-4 flex-1 line-clamp-3">
                    {collection.aiDescription || collection.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {collection.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs bg-accent/20 text-accent rounded font-light"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="flex items-center gap-2 text-accent group-hover:gap-3 transition-all font-light">
                    <span>Explore Collection</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
