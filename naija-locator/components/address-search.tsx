"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Search, Loader2, Home, Clock } from "lucide-react"
import Image from "next/image"

interface AddressResult {
  formatted_address: string
  state: string
  lga: string
  coordinates?: {
    lat: number
    lng: number
  }
  confidence: number
  address_type: string
}

export function AddressSearch() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<AddressResult[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSearch = async () => {
    if (!query.trim()) return

    setLoading(true)
    setError("")

    try {
      const response = await fetch("/api/lookup-address", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
      })

      if (!response.ok) {
        throw new Error("Failed to lookup address")
      }

      const data = await response.json()
      const searchResults = data.results || []
      setResults(searchResults)

      if (searchResults.length > 0) {
        const resultsParam = encodeURIComponent(JSON.stringify(searchResults))
        const queryParam = encodeURIComponent(query)
        window.location.href = `/result?results=${resultsParam}&query=${queryParam}`
      }
    } catch (err) {
      setError("Failed to lookup address. Please try again.")
      console.error("Address lookup error:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch()
    }
  }

  const getLocationMapImage = (result: AddressResult) => {
    return `/placeholder.svg?height=200&width=320&query=${encodeURIComponent(`Nigerian ${result.address_type} area in ${result.state} street view`)}`
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
        <Input
          placeholder="Enter any Nigerian address (e.g., 'Victoria Island Lagos', 'Wuse 2 Abuja')"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1 h-10 sm:h-12 text-sm sm:text-base bg-input/50 border-border/50 focus:border-primary transition-colors"
        />
        <Button
          onClick={handleSearch}
          disabled={loading || !query.trim()}
          className="h-10 sm:h-12 px-4 sm:px-6 bg-primary hover:bg-primary/90 text-primary-foreground font-medium transition-all duration-200 hover:scale-105 text-sm sm:text-base"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 sm:h-5 sm:w-5 animate-spin mr-1 sm:mr-2" />
          ) : (
            <Search className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2" />
          )}
          {loading ? "Searching..." : "Search"}
        </Button>
      </div>

      {error && (
        <div className="text-destructive bg-destructive/10 border border-destructive/20 rounded-lg p-2 sm:p-3 text-xs sm:text-sm animate-slide-up">
          {error}
        </div>
      )}

      {results.length > 0 && (
        <div className="space-y-4 sm:space-y-6 animate-slide-up">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
            <h3 className="text-base sm:text-lg font-semibold text-foreground">
              Found {results.length} location{results.length !== 1 ? "s" : ""}
            </h3>
          </div>

          <div className="grid gap-3 sm:gap-6 md:grid-cols-2 lg:grid-cols-1">
            {results.map((result, index) => (
              <Card
                key={index}
                className="overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg group"
              >
                <div className="flex flex-col lg:flex-row">
                  <div className="relative w-full lg:w-80 h-32 sm:h-48 lg:h-auto bg-muted">
                    <Image
                      src={getLocationMapImage(result) || "/placeholder.svg"}
                      alt={`Preview of ${result.formatted_address}`}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    <div className="absolute top-2 sm:top-3 right-2 sm:right-3">
                      <Badge className="bg-orange-500/90 text-white backdrop-blur-sm text-xs">
                        <Clock className="h-2 w-2 sm:h-3 sm:w-3 mr-1" />
                        Real Map Coming Soon
                      </Badge>
                    </div>
                    <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3 right-2 sm:right-3">
                      <div className="bg-black/70 backdrop-blur-sm rounded-lg p-1 sm:p-2 text-center">
                        <p className="text-white text-xs font-medium">
                          🗺️ Real satellite & street view images coming soon!
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 p-3 sm:p-4 lg:p-6">
                    <div className="flex items-start gap-2 sm:gap-3">
                      <div className="p-1.5 sm:p-2 bg-primary/10 rounded-lg">
                        <Home className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                      </div>
                      <div className="flex-1 space-y-2 sm:space-y-3">
                        <h4 className="font-semibold text-foreground text-sm sm:text-lg leading-tight">
                          {result.formatted_address}
                        </h4>

                        <div className="flex flex-wrap gap-1 sm:gap-2">
                          <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors text-xs">
                            📍 {result.state}
                          </Badge>
                          <Badge
                            variant="outline"
                            className="border-muted-foreground/30 text-muted-foreground hover:border-primary/30 hover:text-primary transition-colors text-xs"
                          >
                            🏛️ {result.lga}
                          </Badge>
                          <Badge
                            variant="outline"
                            className="border-accent/30 text-accent hover:border-accent/50 transition-colors text-xs"
                          >
                            🏢 {result.address_type}
                          </Badge>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary rounded-full" />
                            <span>Confidence: {Math.round(result.confidence * 100)}%</span>
                          </div>
                          {result.coordinates && (
                            <div className="flex items-center gap-1">
                              <MapPin className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                              <span className="font-mono text-xs">
                                {result.coordinates.lat.toFixed(4)}, {result.coordinates.lng.toFixed(4)}
                              </span>
                            </div>
                          )}
                        </div>

                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-1 sm:mt-2 border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200 bg-transparent text-xs sm:text-sm h-8 sm:h-9"
                          disabled
                        >
                          <MapPin className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                          View on Map (Coming Soon)
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
