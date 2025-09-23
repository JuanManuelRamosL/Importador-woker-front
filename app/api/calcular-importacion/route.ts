import { type NextRequest, NextResponse } from "next/server"

const BACKEND_URL = process.env.BACKEND_URL || "https://importacion-server.onrender.com"

export async function POST(request: NextRequest) {
  try {
    const { producto, flete, userId } = await request.json()

    console.log("[v0] Sending calculation request to backend:", { producto, flete, userId })

    const response = await fetch(`${BACKEND_URL}/calcular-importacion`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ producto, flete, userId }),
    })

    if (response.ok) {
      const data = await response.json()
      console.log("[v0] Calculation response received:", data)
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
