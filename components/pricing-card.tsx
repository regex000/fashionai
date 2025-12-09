"use client"

import Link from "next/link"
import { Check } from "lucide-react"
import type { PAYMENT_PLANS } from "@/lib/mock-data"

interface PricingCardProps {
  plan: (typeof PAYMENT_PLANS)[0]
  isSelected: boolean
  onSelect: () => void
}

export default function PricingCard({ plan, isSelected, onSelect }: PricingCardProps) {
  const isFree = plan.price === 0

  return (
    <div
      onClick={onSelect}
      className={`relative backdrop-blur border rounded-2xl p-8 transition-all duration-300 cursor-pointer ${
        isSelected || plan.popular
          ? "border-primary bg-primary/5 scale-105 shadow-2xl"
          : "border-border/30 bg-background/50 hover:border-primary/50 hover:bg-background/80"
      }`}
    >
      {/* Popular Badge */}
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-accent text-background px-4 py-1 rounded-full text-xs font-semibold tracking-wide">
            Most Popular
          </span>
        </div>
      )}

      {/* Plan Name & Price */}
      <div className="mb-8">
        <h3 className="text-2xl font-light tracking-wide mb-3">{plan.name}</h3>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-light">${plan.price}</span>
          <span className="text-muted-foreground font-light">/{isFree ? "forever" : "month"}</span>
        </div>
      </div>

      {/* Features List */}
      <div className="mb-8 space-y-4">
        {plan.features.map((feature, idx) => (
          <div key={idx} className="flex gap-3 items-start">
            <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
            <span className="text-sm font-light text-foreground/80">{feature}</span>
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <Link
        href={isFree ? "/" : `/checkout?plan=${plan.id}`}
        className={`w-full py-3 px-4 rounded-lg font-light tracking-wide transition-all duration-300 text-center block ${
          isSelected || plan.popular
            ? "bg-primary text-background hover:bg-primary/90"
            : "bg-muted text-foreground hover:bg-muted/80"
        }`}
      >
        {isFree ? "Get Started" : "Choose Plan"}
      </Link>
    </div>
  )
}
