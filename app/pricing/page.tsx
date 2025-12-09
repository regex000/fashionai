"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import PricingCard from "@/components/pricing-card"
import { PAYMENT_PLANS } from "@/lib/mock-data"

export default function PricingPage() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-light tracking-tight mb-4">Choose Your Plan</h1>
          <p className="text-lg text-muted-foreground tracking-wide font-light">
            Unlock premium fashion content and exclusive features
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {PAYMENT_PLANS.map((plan) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              isSelected={selectedPlan === plan.id}
              onSelect={() => setSelectedPlan(plan.id)}
            />
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-20 bg-background/50 backdrop-blur border border-border/30 rounded-2xl p-12 max-w-2xl mx-auto">
          <h2 className="text-3xl font-light tracking-tight mb-8">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-2">Can I change my plan anytime?</h3>
              <p className="text-muted-foreground font-light">
                Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the next billing cycle.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-2">Do you offer refunds?</h3>
              <p className="text-muted-foreground font-light">
                We offer a 7-day money-back guarantee for all new subscriptions.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-2">What payment methods do you accept?</h3>
              <p className="text-muted-foreground font-light">
                We accept all major credit cards including Visa, Mastercard, and American Express.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
