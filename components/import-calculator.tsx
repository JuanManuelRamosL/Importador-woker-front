"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Calculator, LogOut, History, TrendingUp, Package, Truck, Shield } from "lucide-react"

interface User {
  id: number
  name: string
  email: string
}

interface ImportCalculatorProps {
  user: User
  onLogout: () => void
}

interface CalculationResult {
  seguro: number
  cif: number
  derechosImportacion: number
  tasaEstadistica: number
  baseIVA: number
  iva: number
  totalImpuestos: number
  honorariosCourier: number
  totalConCourier: number
  costoFinal: number
}

interface Quote {
  id: number
  producto: number
  flete: number
  costoFinal: number
  createdAt: string
}

export function ImportCalculator({ user, onLogout }: ImportCalculatorProps) {
  const [producto, setProducto] = useState("")
  const [flete, setFlete] = useState("")
  const [result, setResult] = useState<CalculationResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [quotes, setQuotes] = useState<Quote[]>([])
  const [showHistory, setShowHistory] = useState(false)

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch("/api/calcular-importacion", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          producto: Number.parseFloat(producto),
          flete: Number.parseFloat(flete),
          userId: user.id,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setResult(data.data)
        loadQuotes() // Recargar historial
      }
    } catch (error) {
      console.error("Error calculating import:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const loadQuotes = async () => {
    try {
      const response = await fetch(`/api/users/${user.id}/cotizaciones`)
      if (response.ok) {
        const data = await response.json()
        setQuotes(data.cotizaciones)
      }
    } catch (error) {
      console.error("Error loading quotes:", error)
    }
  }

  useEffect(() => {
    loadQuotes()
  }, [user.id])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Calculator className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Importador Pro</h1>
              <p className="text-sm text-muted-foreground">Bienvenido, {user.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowHistory(!showHistory)}>
              <History className="w-4 h-4 mr-2" />
              Historial
            </Button>
            <Button variant="outline" size="sm" onClick={onLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Salir
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Calculator Form */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="w-5 h-5" />
                  Calculadora de Importación
                </CardTitle>
                <CardDescription>
                  Ingresa los valores del producto y flete para calcular todos los costos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCalculate} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="producto">Valor del Producto (USD)</Label>
                      <Input
                        id="producto"
                        type="number"
                        step="0.01"
                        min="0"
                        value={producto}
                        onChange={(e) => setProducto(e.target.value)}
                        placeholder="0.00"
                        required
                        className="text-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="flete">Costo de Flete (USD)</Label>
                      <Input
                        id="flete"
                        type="number"
                        step="0.01"
                        min="0"
                        value={flete}
                        onChange={(e) => setFlete(e.target.value)}
                        placeholder="0.00"
                        required
                        className="text-foreground"
                      />
                    </div>
                  </div>
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? "Calculando..." : "Calcular Importación"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Results */}
            {result && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Resultado del Cálculo
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Producto:</span>
                        <span className="font-medium">{formatCurrency(Number.parseFloat(producto))}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Flete:</span>
                        <span className="font-medium">{formatCurrency(Number.parseFloat(flete))}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Seguro (1%):</span>
                        <span className="font-medium">{formatCurrency(result.seguro)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">CIF:</span>
                        <span className="font-medium">{formatCurrency(result.cif)}</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Derechos Importación (16%):</span>
                        <span className="font-medium">{formatCurrency(result.derechosImportacion)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Tasa Estadística (3%):</span>
                        <span className="font-medium">{formatCurrency(result.tasaEstadistica)}</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Base IVA:</span>
                        <span className="font-medium">{formatCurrency(result.baseIVA)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">IVA (21%):</span>
                        <span className="font-medium">{formatCurrency(result.iva)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Total Impuestos:</span>
                        <span className="font-medium">{formatCurrency(result.totalImpuestos)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Honorarios Courier:</span>
                        <span className="font-medium">{formatCurrency(result.honorariosCourier)}</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between text-lg font-bold">
                        <span>Costo Final:</span>
                        <span className="text-primary">{formatCurrency(result.costoFinal)}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Info Cards */}
            <div className="grid gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                      <Package className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium">Derechos de Importación</p>
                      <p className="text-sm text-muted-foreground">16% sobre CIF</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                      <Shield className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium">Seguro</p>
                      <p className="text-sm text-muted-foreground">1% sobre Producto + Flete</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                      <Truck className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium">Honorarios Courier</p>
                      <p className="text-sm text-muted-foreground">USD 60 fijos</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* History */}
            {showHistory && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <History className="w-5 h-5" />
                    Últimas Cotizaciones
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {quotes.length > 0 ? (
                    <div className="space-y-3">
                      {quotes.slice(0, 5).map((quote) => (
                        <div key={quote.id} className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                          <div>
                            <p className="text-sm font-medium">
                              {formatCurrency(quote.producto)} + {formatCurrency(quote.flete)}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(quote.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                          <Badge variant="secondary">{formatCurrency(quote.costoFinal)}</Badge>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground text-center py-4">No hay cotizaciones aún</p>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
