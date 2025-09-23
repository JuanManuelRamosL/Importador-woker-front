import { type NextRequest, NextResponse } from "next/server"

const BACKEND_URL = process.env.BACKEND_URL || "https://importacion-server.onrender.com"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const userId = params.id

    console.log("[v0] Fetching quotes for user:", userId)

    const response = await fetch(`${BACKEND_URL}/users/${userId}/cotizaciones`)

    if (response.ok) {
      const data = await response.json()
      console.log("[v0] Quotes data received:", data)
      return NextResponse.json(data)
    } else {
      const errorData = await response.json()
      console.error("[v0] Backend error:", errorData)
      return NextResponse.json({ error: errorData.error }, { status: response.status })
    }
  } catch (error) {
    console.error("[v0] Error connecting to backend:", error)
    return NextResponse.json({ error: "Error de conexión con el servidor" }, { status: 500 })
  }
}
