export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { planId, cardNumber, cardExpiry, cardCvc } = body

    console.log("[v0] Processing payment for plan:", planId)

    // Simulate payment processing (dummy payment)
    if (!cardNumber || cardNumber.length < 13) {
      return Response.json({ error: "Invalid card number" }, { status: 400 })
    }

    // Simulate successful payment after 1 second
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const transactionId = `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    return Response.json({
      success: true,
      transactionId,
      planId,
      message: "Payment processed successfully",
      status: "completed",
      amount: getPlanPrice(planId),
    })
  } catch (error) {
    console.error("Payment processing error:", error)
    return Response.json({ error: "Payment processing failed" }, { status: 500 })
  }
}

function getPlanPrice(planId: string): number {
  const prices: { [key: string]: number } = {
    premium: 9.99,
    vip: 24.99,
  }
  return prices[planId] || 0
}
