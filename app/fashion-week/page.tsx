import Navigation from "@/components/navigation"
import FashionWeekGrid from "@/components/fashion-week-grid"

export default function FashionWeekPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl sm:text-5xl font-light tracking-tight mb-4">Fashion Week Calendar</h1>
        <p className="text-muted-foreground text-lg font-light mb-16">
          Stay updated with international and local fashion weeks
        </p>
        <FashionWeekGrid />
      </div>
    </div>
  )
}
