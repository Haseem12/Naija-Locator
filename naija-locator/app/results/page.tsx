"use client"

import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Home, ArrowLeft, Clock } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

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

export default function ResultsPage() {
  const searchParams = useSearchParams()
  const [results, setResults] = useState<AddressResult[]>([])
  const [query, setQuery] = useState("")

  useEffect(() => {
    const resultsParam = searchParams.get("results")
    const queryParam = searchParams.get("query")

    if (resultsParam) {
      try {
        setResults(JSON.parse(decodeURIComponent(resultsParam)))
      } catch (error) {
        console.error("Failed to parse results:", error)
      }
    }

    if (queryParam) {
      setQuery(decodeURIComponent(queryParam))
    }
  }, [searchParams])

  const getLocationMapImage = (result: AddressResult) => {
    return `/placeholder.svg?height=300&width=400&query=${encodeURIComponent(`Nigerian ${result.address_type} settlement in ${result.state}`)}`
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <Image
          src="/nigerian-traditional-settlement-aerial-view-with-m.png"
          alt="Nigerian Settlement Background"
          fill
          className="object-cover animate-drift"
          priority
        />
      </div>

      <div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-4 h-4 sm:w-6 sm:h-6 bg-primary/20 rounded-full animate-bubble`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${6 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-6 sm:py-8">
        <div className="flex items-center gap-4 mb-6 sm:mb-8">
          <Link href="/">
            <Button variant="outline" size="sm" className="bg-card/80 backdrop-blur-sm border-border/50">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Search
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-xl sm:text-2xl font-bold text-foreground">Search Results for "{query}"</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Found {results.length} location{results.length !== 1 ? "s" : ""} in Nigeria
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
          {results.map((result, index) => (
            <Card
              key={index}
              className="overflow-hidden bg-card/80 backdrop-blur-sm border-border/50 hover:bg-card/90 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex flex-col">
                <div className="relative h-48 sm:h-64 bg-muted">
                  <Image
                    src={getLocationMapImage(result) || "/placeholder.svg"}
                    alt={`Nigerian settlement in ${result.state}`}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-orange-500/90 text-white backdrop-blur-sm">
                      <Clock className="h-3 w-3 mr-1" />
                      Real Map Coming Soon
                    </Badge>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="text-white font-semibold text-lg sm:text-xl mb-1">{result.formatted_address}</h3>
                    <div className="flex flex-wrap gap-2">
                      <Badge className="bg-primary/90 text-primary-foreground">📍 {result.state}</Badge>
                      <Badge variant="secondary" className="bg-secondary/90 text-secondary-foreground">
                        🏛️ {result.lga}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="p-4 sm:p-6 bg-secondary/10 backdrop-blur-sm">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-primary/20 rounded-lg">
                      <Home className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 space-y-3">
                      <div className="flex flex-wrap gap-2">
                        <Badge
                          variant="outline"
                          className="border-accent/30 text-accent hover:border-accent/50 transition-colors"
                        >
                          🏢 {result.address_type}
                        </Badge>
                        <Badge
                          variant="outline"
                          className="border-primary/30 text-primary hover:border-primary/50 transition-colors"
                        >
                          ✨ {Math.round(result.confidence * 100)}% Confidence
                        </Badge>
                      </div>

                      {result.coordinates && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span className="font-mono">
                            {result.coordinates.lat.toFixed(4)}, {result.coordinates.lng.toFixed(4)}
                          </span>
                        </div>
                      )}

                      <div className="pt-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200 bg-transparent"
                          disabled
                        >
                          <MapPin className="h-4 w-4 mr-2" />
                          View on Interactive Map (Coming Soon)
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-card/60 backdrop-blur-sm rounded-lg p-4 border border-border/30">
            <p className="text-sm text-muted-foreground">
              Powered by <span className="text-primary font-semibold">Sagheer+ Lab</span>
            </p>
            <p className="text-xs text-muted-foreground mt-1">Innovation Hub Abuja, Wuse 2 Nigeria</p>
          </div>
        </div>
      </div>
    </div>
  )
}
