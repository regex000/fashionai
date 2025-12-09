import { MOCK_FEATURED_CONTENT } from "@/lib/mock-data"

export async function GET() {
  try {
    return Response.json(MOCK_FEATURED_CONTENT)
  } catch (error) {
    console.error("Error fetching featured content:", error)
    return Response.json([], { status: 500 })
  }
}
