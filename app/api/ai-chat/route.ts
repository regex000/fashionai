import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function POST(request: Request) {
  try {
    const { message } = await request.json()

    const { text } = await generateText({
      model: openai("gpt-4-turbo"),
      system: `You are Fashion AI, an expert fashion advisor. You help users with:
- Fashion recommendations based on weather and location
- Latest fashion week information
- Fashion magazine insights
- Lifestyle fashion advice
- Style tips and trends
Always be concise, stylish, and informative. Keep responses under 200 words.`,
      prompt: message,
    })

    return Response.json({ reply: text })
  } catch (error) {
    console.error("AI chat error:", error)
    return Response.json({ error: "Failed to process your request" }, { status: 500 })
  }
}
