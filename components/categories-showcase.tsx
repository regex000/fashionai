"use client"

import { useState, useEffect } from "react"
import { ArrowRight } from "lucide-react"

interface Category {
  id: string
  name: string
  description: string
  icon: string
  color: string
}

export default function CategoriesShowcase() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("/api/categories")
        const data = await response.json()
        setCategories(data)
      } catch (error) {
        console.error("Error fetching categories:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchCategories()
  }, [])

  if (loading) {
    return (
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-40 glass rounded-lg animate-pulse"></div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 border-b border-border/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-light tracking-tight mb-12 elegant-text">Browse by Category</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className="group cursor-pointer glass p-8 rounded-lg hover:border-accent/50 transition-all duration-300"
            >
              <div className="text-4xl mb-4">{category.icon}</div>
              <h3 className="text-xl font-light tracking-tight mb-2 group-hover:text-accent transition-colors">
                {category.name}
              </h3>
              <p className="text-sm text-muted-foreground font-light mb-4">{category.description}</p>
              <div className="flex items-center gap-2 text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-xs font-light">Explore</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
