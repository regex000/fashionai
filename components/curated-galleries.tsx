"use client"

import { useState, useEffect } from "react"
import { ChevronRight } from "lucide-react"
import Link from "next/link"

interface Gallery {
  id: string
  title: string
  description: string
  itemCount: number
  featured: string
  category: string
}

export default function CuratedGalleries() {
  const [galleries, setGalleries] = useState<Gallery[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchGalleries = async () => {
      try {
        const response = await fetch("/api/galleries")
        const data = await response.json()
        setGalleries(data)
      } catch (error) {
        console.error("Error fetching galleries:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchGalleries()
  }, [])

  if (loading) {
    return (
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-80 glass rounded-xl animate-pulse"></div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 border-b border-border/30">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl font-light tracking-tight elegant-text mb-2">Curated Collections</h2>
          <p className="text-muted-foreground font-light">
            Explore our handpicked fashion galleries and lifestyle collections
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {galleries.map((gallery) => (
            <Link
              key={gallery.id}
              href={`/galleries/${gallery.id}`}
              className="group cursor-pointer block"
            >
              <div className="relative overflow-hidden rounded-xl mb-4 h-64 bg-gradient-to-br from-accent/10 to-primary/5">
                <img
                  src={gallery.featured || "/placeholder.svg"}
                  alt={gallery.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-light tracking-tight group-hover:text-accent transition-colors">
                    {gallery.title}
                  </h3>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
                <p className="text-sm text-muted-foreground font-light">{gallery.description}</p>
                <p className="text-xs text-accent/60 font-light">{gallery.itemCount} items</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
