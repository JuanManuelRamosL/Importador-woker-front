import { type NextRequest, NextResponse } from "next/server"

const BACKEND_URL = process.env.BACKEND_URL || "https://importacion-server.onrender.com"

export async function POST(request: NextRequest) {
  try {
    console.log("[v0] Login API route called")

    const body = await request.json()
    console.log("[v0] Login request body:", { email: body.email, password: "[HIDDEN]" })

    const response = await fetch(`${BACKEND_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    })

    const data = await response.json()
    console.log("[v0] Backend login response:", {
      status: response.status,
      success: data.success,
      user: data.user ? { id: data.user.id, email: data.user.email } : null,
    })

    if (!response.ok) {
      return NextResponse.json(data, { status: response.status })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error("[v0] Login API error:", error)
    return NextResponse.json({ error: "Error de conexión con el servidor" }, { status: 500 })
  }
}
