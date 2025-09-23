import { type NextRequest, NextResponse } from "next/server"

const BACKEND_URL = process.env.BACKEND_URL || "https://importacion-server.onrender.com"

export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json()

    const response = await fetch(`${BACKEND_URL}/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, password }),
    })

    if (response.ok) {
      const userData = await response.json()
      return NextResponse.json(userData)
    } else {
      const errorData = await response.json()
      return NextResponse.json({ error: errorData.error }, { status: response.status })
    }
  } catch (error) {
    console.error("[v0] Error connecting to backend:", error)
    return NextResponse.json({ error: "Error de conexión con el servidor" }, { status: 500 })
  }
}
