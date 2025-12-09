import { MOCK_MAGAZINES } from "@/lib/mock-data"

export async function GET() {
  try {
    return Response.json({ magazines: MOCK_MAGAZINES })
  } catch (error) {
    console.error("Error fetching magazines:", error)
    return Response.json({ magazines: [] }, { status: 500 })
  }
}
