import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function POST(request: Request) {
  try {
    const { weather, location } = await request.json()

    const { text } = await generateText({
      model: openai("gpt-4-turbo"),
      prompt: `Generate 4 fashion recommendations for these conditions:
Location: ${location}
Weather: ${weather.condition}
Temperature: ${weather.temp}°C
Humidity: ${weather.humidity}%
Wind: ${weather.wind} km/h

For each recommendation, include: title, description (1 sentence), and specific clothing items (comma-separated).
Format as JSON array with keys: title, description, items.
Only return valid JSON, no markdown.`,
    })

    const recommendationsData = JSON.parse(text)

    return Response.json({
      recommendations: recommendationsData.map((rec: any, idx: number) => ({
        id: `rec-${idx}`,
        ...rec,
      })),
    })
  } catch (error) {
    console.error("Weather fashion API error:", error)
    return Response.json({
      recommendations: [
        {
          id: "rec-1",
          title: "Casual Comfort",
          description: "Stay comfortable with breathable fabrics suitable for the current weather.",
          items: "Cotton t-shirt, linen pants, canvas sneakers, lightweight jacket",
        },
      ],
    })
  }
}
