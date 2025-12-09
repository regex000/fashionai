import Navigation from "@/components/navigation"
import CuratedGalleries from "@/components/curated-galleries"

export default function GalleriesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl sm:text-5xl font-light tracking-tight mb-4">Curated Collections</h1>
        <p className="text-muted-foreground text-lg font-light mb-16">
          Explore our handpicked fashion galleries and lifestyle collections
        </p>
      </div>
      <CuratedGalleries />
    </div>
  )
}
