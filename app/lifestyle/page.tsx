import Navigation from "@/components/navigation"
import LifestyleGrid from "@/components/lifestyle-grid"

export default function LifestylePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl sm:text-5xl font-light tracking-tight mb-4">Lifestyle Fashion</h1>
        <p className="text-muted-foreground text-lg font-light mb-16">
          Explore fashion trends for everyday elegance and style
        </p>
        <LifestyleGrid />
      </div>
    </div>
  )
}
