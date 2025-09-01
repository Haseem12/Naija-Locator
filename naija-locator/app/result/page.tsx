"use client"

import { Suspense, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, MapPin, Home, Download, Clock } from "lucide-react"
import Link from "next/link"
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

function ResultsContent() {
  const searchParams = useSearchParams()
  const [results, setResults] = useState<AddressResult[]>([])
  const [query, setQuery] = useState("")

  useEffect(() => {
    const resultsParam = searchParams.get("results")
    const queryParam = searchParams.get("query")

    if (resultsParam) {
      try {
        const parsedResults = JSON.parse(decodeURIComponent(resultsParam))
        setResults(parsedResults)
      } catch (error) {
        console.error("Error parsing results:", error)
      }
    }

    if (queryParam) {
      setQuery(decodeURIComponent(queryParam))
    }
  }, [searchParams.get("results"), searchParams.get("query")]) // Fixed infinite re-render by extracting searchParams values and using them as dependencies

  const getLocationMapImage = (result: AddressResult) => {
    return `/placeholder.svg?height=400&width=600&query=${encodeURIComponent(`Nigerian ${result.address_type} settlement in ${result.state} aerial view`)}`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Animated Background Bubbles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-emerald-400/10 to-teal-400/10 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 100 + 20}px`,
              height: `${Math.random() * 100 + 20}px`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 10 + 10}s`,
            }}
          />
        ))}
      </div>

      {/* Movable Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('/nigerian-traditional-settlement-aerial-view-with-m.png')] bg-repeat bg-center animate-slow-pan" />
      </div>

      <div className="relative z-10 container mx-auto px-3 sm:px-4 py-4 sm:py-8">
        {/* Header */}
        <div className="flex items-center gap-2 sm:gap-4 mb-4 sm:mb-8">
          <Link href="/">
            <Button
              variant="ghost"
              size="sm"
              className="text-emerald-400 hover:text-emerald-300 hover:bg-emerald-400/10 p-1 sm:p-2"
            >
              <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
              <span className="text-xs sm:text-sm">Back</span>
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-lg sm:text-2xl lg:text-3xl font-bold text-white mb-1">Search Results</h1>
            <p className="text-xs sm:text-sm text-emerald-300/80">
              Found {results.length} location{results.length !== 1 ? "s" : ""} for "{query}"
            </p>
          </div>
        </div>

        {/* Results Grid */}
        <div className="grid gap-3 sm:gap-6 lg:grid-cols-2">
          {results.map((result, index) => (
            <Card
              key={index}
              className="overflow-hidden bg-slate-800/40 backdrop-blur-md border-slate-700/50 hover:border-emerald-400/30 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-400/10 group"
            >
              <div className="flex flex-col lg:flex-row h-full">
                {/* Image Section */}
                <div className="relative w-full lg:w-64 h-32 sm:h-48 lg:h-auto bg-slate-700/30">
                  <Image
                    src={getLocationMapImage(result) || "/placeholder.svg"}
                    alt={`Nigerian settlement in ${result.state}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-slate-900/20" />

                  {/* Coming Soon Badge */}
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-orange-500/90 text-white backdrop-blur-sm text-xs">
                      <Clock className="h-2 w-2 mr-1" />
                      Real Map Soon
                    </Badge>
                  </div>

                  {/* Nigerian Settlement Label */}
                  <div className="absolute bottom-2 left-2 right-2">
                    <div className="bg-slate-900/80 backdrop-blur-sm rounded-lg p-1.5 sm:p-2 text-center">
                      <p className="text-emerald-300 text-xs font-medium">🏘️ Nigerian Settlement View</p>
                    </div>
                  </div>
                </div>

                {/* Content Section - Fainted */}
                <div className="flex-1 p-3 sm:p-4 lg:p-6 bg-slate-800/20 backdrop-blur-sm">
                  <div className="flex items-start gap-2 sm:gap-3 h-full">
                    <div className="p-1.5 sm:p-2 bg-emerald-400/20 rounded-lg">
                      <Home className="h-3 w-3 sm:h-4 sm:w-4 text-emerald-400" />
                    </div>

                    <div className="flex-1 space-y-2 sm:space-y-3">
                      {/* Address - Fainted Text */}
                      <h4 className="font-semibold text-white/70 text-sm sm:text-base lg:text-lg leading-tight">
                        {result.formatted_address}
                      </h4>

                      {/* Badges */}
                      <div className="flex flex-wrap gap-1 sm:gap-2">
                        <Badge className="bg-emerald-400/20 text-emerald-300 border-emerald-400/30 text-xs">
                          📍 {result.state}
                        </Badge>
                        <Badge className="bg-slate-700/50 text-slate-300 border-slate-600/50 text-xs">
                          🏛️ {result.lga}
                        </Badge>
                        <Badge className="bg-teal-400/20 text-teal-300 border-teal-400/30 text-xs">
                          🏢 {result.address_type}
                        </Badge>
                      </div>

                      {/* Details - Fainted */}
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-xs sm:text-sm text-slate-400">
                        <div className="flex items-center gap-1">
                          <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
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

                      {/* Action Button */}
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-2 border-emerald-400/30 text-emerald-300 hover:bg-emerald-400/20 hover:text-emerald-200 transition-all duration-300 bg-transparent text-xs sm:text-sm h-7 sm:h-8"
                        disabled
                      >
                        <MapPin className="h-3 w-3 mr-1 sm:mr-2" />
                        View Details (Soon)
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Download Section */}
        <div className="mt-6 sm:mt-8 text-center">
          <Button
            variant="outline"
            className="border-emerald-400/30 text-emerald-300 hover:bg-emerald-400/20 hover:text-emerald-200 transition-all duration-300 bg-slate-800/40 backdrop-blur-sm text-sm sm:text-base"
            onClick={() => {
              const dataStr = JSON.stringify(results, null, 2)
              const dataBlob = new Blob([dataStr], { type: "application/json" })
              const url = URL.createObjectURL(dataBlob)
              const link = document.createElement("a")
              link.href = url
              link.download = `naija-locator-results-${Date.now()}.json`
              link.click()
            }}
          >
            <Download className="h-4 w-4 mr-2" />
            Download Results
          </Button>
        </div>
      </div>
    </div>
  )
}

export default function ResultsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
          <div className="text-white text-lg">Loading results...</div>
        </div>
      }
    >
      <ResultsContent />
    </Suspense>
  )
}
