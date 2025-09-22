"use client"

import { useState } from "react"
import { AuthForm } from "@/components/auth-form"
import { ImportCalculator } from "@/components/import-calculator"

export default function HomePage() {
  const [user, setUser] = useState<{ id: number; name: string; email: string } | null>(null)

  const handleAuthSuccess = (userData: { id: number; name: string; email: string }) => {
    setUser(userData)
  }

  const handleLogout = () => {
    setUser(null)
  }

  return (
    <main className="min-h-screen bg-background">
      {!user ? (
        <AuthForm onAuthSuccess={handleAuthSuccess} />
      ) : (
        <ImportCalculator user={user} onLogout={handleLogout} />
      )}
    </main>
  )
}
