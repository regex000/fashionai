import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function POST(request: Request) {
  try {
    const { latitude, longitude, location } = await request.json()

    if (!latitude || !longitude || !location) {
      return Response.json(
        { success: false, error: "Missing location data" },
        { status: 400 }
      )
    }

    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const todayString = today.toISOString().split('T')[0]

    console.log(`Generating fashion weeks for: ${location} (${latitude}, ${longitude})`)

    try {
      const { text } = await generateText({
        model: openai("gpt-4-turbo"),
        prompt: `Generate 3-4 upcoming fashion weeks near ${location} in JSON format.
The current date is ${todayString}. Generate only fashion weeks that start from today onwards.
Prioritize fashion weeks in or near ${location}, but can include nearby international fashion weeks.
Include: id, name, location, date (as YYYY-MM-DD, must be >= ${todayString}), type (International or Local), description (1-2 lines).
Format as JSON array with keys: id, name, location, date, type, description.
Sort by date in ascending order.
Only return valid JSON, no markdown.`,
      })

      const weeksData = JSON.parse(text)

      // Filter to ensure only upcoming dates
      const currentDate = new Date()
      currentDate.setHours(0, 0, 0, 0)

      const filteredWeeks = weeksData
        .filter((week: any) => {
          const weekDate = new Date(week.date)
          return weekDate >= currentDate
        })
        .sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime())

      return Response.json({
        weeks: filteredWeeks.map((week: any, idx: number) => ({
          ...week,
          id: `week-${idx}`,
        })),
      })
    } catch (aiError) {
      console.error("AI generation failed, using fallback data:", aiError)
      // Fallback to mock data
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      const nextWeek = new Date(today)
      nextWeek.setDate(nextWeek.getDate() + 7)
      const nextMonth = new Date(today)
      nextMonth.setDate(nextMonth.getDate() + 30)

      return Response.json({
        weeks: [
          {
            id: "week-1",
            name: "Local Fashion Week",
            location: location,
            date: nextWeek.toISOString().split('T')[0],
            type: "Local",
            description: "Upcoming fashion week featuring local designers and emerging talent in your area.",
          },
          {
            id: "week-2",
            name: "Regional Fashion Showcase",
            location: location,
            date: nextMonth.toISOString().split('T')[0],
            type: "Local",
            description: "A celebration of regional fashion with collections from established and new designers.",
          },
        ],
      })
    }
  } catch (error) {
    console.error("Error in fashion weeks API:", error)
    return Response.json(
      { success: false, error: "Failed to fetch fashion weeks" },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const nextWeek = new Date(today)
    nextWeek.setDate(nextWeek.getDate() + 7)
    const nextMonth = new Date(today)
    nextMonth.setDate(nextMonth.getDate() + 30)

    // Fallback for GET requests (if accessed directly)
    return Response.json({
      weeks: [
        {
          id: "week-1",
          name: "Paris Fashion Week",
          location: "Paris, France",
          date: nextWeek.toISOString().split('T')[0],
          type: "International",
          description:
            "The most prestigious fashion week featuring haute couture and ready-to-wear collections from top designers worldwide.",
        },
        {
          id: "week-2",
          name: "Milan Fashion Week",
          location: "Milan, Italy",
          date: nextMonth.toISOString().split('T')[0],
          type: "International",
          description:
            "Showcasing the latest ready-to-wear collections from leading Italian and international designers.",
        },
      ],
    })
  } catch (error) {
    console.error("Error in fashion weeks GET:", error)
    return Response.json(
      { success: false, error: "Failed to fetch fashion weeks" },
      { status: 500 }
    )
  }
}
