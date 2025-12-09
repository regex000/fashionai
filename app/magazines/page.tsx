import Navigation from "@/components/navigation"
import MagazineGrid from "@/components/magazine-grid"

export default function MagazinesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl sm:text-5xl font-light tracking-tight mb-4">Fashion Magazines</h1>
        <p className="text-muted-foreground text-lg font-light mb-16">
          Explore the latest from international and local fashion publications
        </p>
        <MagazineGrid />
      </div>
    </div>
  )
}
