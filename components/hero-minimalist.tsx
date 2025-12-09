"use client"

import { useEffect, useState } from "react"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

const sliderImages = [
  {
    src: "/designer-haute-couture.jpg",
    alt: "AI-Curated Haute Couture Collection",
    title: "Haute Couture",
  },
  {
    src: "/runway-show-photography.jpg",
    alt: "AI Fashion Week Runway",
    title: "Runway Shows",
  },
  {
    src: "/street-style-fashion-trends.jpg",
    alt: "AI Street Style Analysis",
    title: "Street Style",
  },
  {
    src: "/seasonal-fashion-trends.jpg",
    alt: "AI Seasonal Trends",
    title: "Seasonal Trends",
  },
  {
    src: "/luxury-fashion-week-runway.jpg",
    alt: "AI Luxury Fashion",
    title: "Luxury Fashion",
  },
]

export default function HeroMinimalist() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    setIsVisible(true)

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % sliderImages.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length)
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden pt-20">
      {/* Subtle background elements */}
      <div className="absolute inset-0 -z-10 opacity-20">
        <div className="absolute top-1/4 -right-1/4 w-96 h-96 bg-accent rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute -bottom-1/4 -left-1/4 w-96 h-96 bg-primary/30 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="w-full max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div
            className={`transform transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="mb-8">
              <p className="text-sm tracking-widest font-light text-accent/80 uppercase mb-4">
                ✨ Fashion Intelligence Platform
              </p>
              <h1 className="text-5xl sm:text-6xl lg:text-6xl font-light tracking-tight mb-6 elegant-text leading-tight">
                Your Style,
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent via-primary to-accent">
                  AI-Curated
                </span>
              </h1>
            </div>

            <p className="text-lg text-muted-foreground font-light leading-relaxed mb-12 max-w-xl">
              Welcome to the future of fashion discovery. Our AI analyzes your preferences, weather, location, and personal style to curate the perfect fashion moments just for you. From international runways to emerging local designers.
            </p>
          </div>

          {/* Right Slider */}
          <div
            className={`transform transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="relative group">
              {/* Main Image */}
              <div className="relative h-96 sm:h-[500px] rounded-2xl overflow-hidden glass border border-border/50">
                <Image
                  src={sliderImages[currentSlide].src}
                  alt={sliderImages[currentSlide].alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  priority
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>

                {/* Image Title */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-white font-light text-lg tracking-tight">
                    {sliderImages[currentSlide].title}
                  </p>
                </div>
              </div>

              {/* Navigation Buttons */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Dots Indicator */}
              <div className="flex justify-center gap-2 mt-6">
                {sliderImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentSlide
                        ? "bg-accent w-8"
                        : "bg-border/50 w-2 hover:bg-border"
                    }`}
                  />
                ))}
              </div>

              {/* Slide Counter */}
              <p className="text-center text-xs text-muted-foreground font-light mt-4">
                {currentSlide + 1} / {sliderImages.length}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
