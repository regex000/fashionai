"use client"

import { useState, useEffect } from "react"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

interface Article {
  id: string
  title: string
  description: string
  category: string
  image: string
}

export default function FeaturedCollection() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFeaturedArticles = async () => {
      try {
        const response = await fetch("/api/featured-content")
        const data = await response.json()
        setArticles(data)
      } catch (error) {
        console.error("Error fetching featured content:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchFeaturedArticles()
  }, [])

  if (loading) {
    return (
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="h-64 glass rounded-xl animate-pulse"></div>
        </div>
      </section>
    )
  }

  if (!articles.length) return null

  const featured = articles[0]

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 border-b border-border/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-light tracking-tight mb-12 elegant-text">Featured This Week</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main featured */}
          <div className="lg:col-span-2">
            <Link href={`/article/${featured.id}`}>
              <div className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl mb-6">
                  <div className="aspect-video bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
                    <img
                      src={featured.image || "/placeholder.svg"}
                      alt={featured.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-light tracking-widest text-accent uppercase">{featured.category}</span>
                    <span className="text-xs text-muted-foreground">Today</span>
                  </div>
                  <h3 className="text-2xl font-light tracking-tight elegant-text leading-tight hover:text-accent transition-colors">
                    {featured.title}
                  </h3>
                  <p className="text-muted-foreground font-light leading-relaxed">{featured.description}</p>
                  <button className="flex items-center gap-2 text-accent hover:gap-3 transition-all font-light mt-4">
                    Read Full Article
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Link>
          </div>

          {/* Side articles */}
          <div className="space-y-6">
            {articles.slice(1, 4).map((article) => (
              <Link key={article.id} href={`/article/${article.id}`}>
                <div className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-lg mb-3 h-32">
                    <div className="w-full h-full bg-gradient-to-br from-secondary/30 to-primary/10 flex items-center justify-center">
                      <img
                        src={article.image || "/placeholder.svg"}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                  </div>
                  <span className="text-xs font-light tracking-widest text-accent/70 uppercase">{article.category}</span>
                  <h4 className="text-sm font-light tracking-tight mt-2 line-clamp-2 hover:text-accent transition-colors">
                    {article.title}
                  </h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
