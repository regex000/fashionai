import { useEffect, useState } from "react"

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

interface UseCuratedCollectionsReturn {
  collections: CuratedCollection[]
  isLoading: boolean
  error: string | null
  source: "ai" | "mock"
  refetch: () => Promise<void>
}

export function useCuratedCollections(): UseCuratedCollectionsReturn {
  const [collections, setCollections] = useState<CuratedCollection[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [source, setSource] = useState<"ai" | "mock">("mock")

  const fetchCollections = async () => {
    try {
      setIsLoading(true)
      setError(null)

      const response = await fetch("/api/curated-collections")
      if (!response.ok) {
        throw new Error("Failed to fetch collections")
      }

      const data = await response.json()
      setCollections(data.collections)
      setSource(data.source)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Unknown error"
      setError(errorMessage)
      console.error("Error fetching collections:", err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchCollections()
  }, [])

  return {
    collections,
    isLoading,
    error,
    source,
    refetch: fetchCollections,
  }
}
