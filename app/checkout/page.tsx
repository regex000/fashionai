"use client"

import type React from "react"

import { useState, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import Navigation from "@/components/navigation"
import { PAYMENT_PLANS } from "@/lib/mock-data"
import { ArrowLeft } from "lucide-react"

function CheckoutContent() {
  const searchParams = useSearchParams()
  const planId = searchParams.get("plan") || "premium"
  const plan = PAYMENT_PLANS.find((p) => p.id === planId)

  const [formData, setFormData] = useState({
    cardNumber: "",
    cardExpiry: "",
    cardCvc: "",
    cardName: "",
    email: "",
  })

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")
  const [transactionId, setTransactionId] = useState("")

  if (!plan) {
    return (
      <div className="text-center py-20">
        <p className="text-red-500">Plan not found</p>
        <Link href="/pricing" className="text-primary hover:underline mt-4 block">
          Back to Pricing
        </Link>
      </div>
    )
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      console.log("[v0] Submitting payment for plan:", planId)

      const response = await fetch("/api/payment/process", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planId,
          ...formData,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Payment failed")
      }

      console.log("[v0] Payment successful:", data)

      setTransactionId(data.transactionId)
      setSuccess(true)
    } catch (err) {
      console.error("[v0] Payment error:", err)
      setError(err instanceof Error ? err.message : "An error occurred during payment processing")
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
        <Navigation />
        <main className="max-w-2xl mx-auto px-4 py-20 text-center">
          <div className="bg-background/50 backdrop-blur border border-border/30 rounded-2xl p-12">
            <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <div className="text-3xl">✓</div>
            </div>
            <h1 className="text-4xl font-light tracking-tight mb-4">Payment Successful!</h1>
            <p className="text-lg text-muted-foreground mb-4 font-light">
              Your subscription to {plan.name} has been activated.
            </p>
            <p className="text-sm text-muted-foreground mb-8 font-light">
              Transaction ID: <code className="bg-muted px-2 py-1 rounded">{transactionId}</code>
            </p>
            <Link
              href="/"
              className="inline-block bg-primary text-background px-8 py-3 rounded-lg font-light tracking-wide hover:bg-primary/90 transition-colors"
            >
              Return to Home
            </Link>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <Navigation />

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Back Link */}
        <Link
          href="/pricing"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-12 font-light"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Pricing
        </Link>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Order Summary */}
          <div className="md:col-span-1">
            <div className="bg-background/50 backdrop-blur border border-border/30 rounded-2xl p-8 sticky top-24">
              <h2 className="text-xl font-light tracking-tight mb-6">Order Summary</h2>
              <div className="space-y-4 mb-8 pb-8 border-b border-border/30">
                <div className="flex justify-between text-sm font-light">
                  <span className="text-muted-foreground">Plan:</span>
                  <span>{plan.name}</span>
                </div>
                <div className="flex justify-between text-sm font-light">
                  <span className="text-muted-foreground">Billing:</span>
                  <span>{plan.period}</span>
                </div>
                <div className="flex justify-between text-lg font-light">
                  <span>Total:</span>
                  <span className="text-accent">${plan.price}</span>
                </div>
              </div>
              <ul className="space-y-3 text-sm font-light text-muted-foreground">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-accent mt-1">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Payment Form */}
          <div className="md:col-span-2">
            <div className="bg-background/50 backdrop-blur border border-border/30 rounded-2xl p-8">
              <h2 className="text-2xl font-light tracking-tight mb-8">Payment Details</h2>

              {error && (
                <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-600 text-sm font-light">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Cardholder Name */}
                <div>
                  <label className="block text-sm font-light tracking-wide mb-2">Cardholder Name</label>
                  <input
                    type="text"
                    name="cardName"
                    value={formData.cardName}
                    onChange={handleInputChange}
                    required
                    placeholder="John Doe"
                    className="w-full bg-muted/50 border border-border/30 rounded-lg px-4 py-3 font-light focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-light tracking-wide mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="john@example.com"
                    className="w-full bg-muted/50 border border-border/30 rounded-lg px-4 py-3 font-light focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors"
                  />
                </div>

                {/* Card Number */}
                <div>
                  <label className="block text-sm font-light tracking-wide mb-2">Card Number</label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    required
                    placeholder="4111 1111 1111 1111"
                    maxLength={19}
                    className="w-full bg-muted/50 border border-border/30 rounded-lg px-4 py-3 font-light focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors"
                  />
                  <p className="text-xs text-muted-foreground mt-2 font-light">Test card: 4111 1111 1111 1111</p>
                </div>

                {/* Expiry & CVC */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-light tracking-wide mb-2">Expiry Date</label>
                    <input
                      type="text"
                      name="cardExpiry"
                      value={formData.cardExpiry}
                      onChange={handleInputChange}
                      required
                      placeholder="MM/YY"
                      maxLength={5}
                      className="w-full bg-muted/50 border border-border/30 rounded-lg px-4 py-3 font-light focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-light tracking-wide mb-2">CVC</label>
                    <input
                      type="text"
                      name="cardCvc"
                      value={formData.cardCvc}
                      onChange={handleInputChange}
                      required
                      placeholder="123"
                      maxLength={4}
                      className="w-full bg-muted/50 border border-border/30 rounded-lg px-4 py-3 font-light focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-background py-3 rounded-lg font-light tracking-wide hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors mt-8"
                >
                  {loading ? "Processing..." : `Pay $${plan.price}`}
                </button>

                <p className="text-xs text-muted-foreground text-center font-light">
                  Your payment information is secure and encrypted.
                </p>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CheckoutContent />
    </Suspense>
  )
}
