"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Upload, Download, FileText, CheckCircle, AlertCircle, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface AnalyzedAddress {
  original: string
  formatted_address: string
  state: string
  lga: string
  coordinates?: { lat: number; lng: number }
  confidence: number
  address_type: string
  status: "success" | "error"
  error?: string
}

export function BulkAddressUpload() {
  const [file, setFile] = useState<File | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [results, setResults] = useState<AnalyzedAddress[]>([])
  const [processedCount, setProcessedCount] = useState(0)
  const [totalCount, setTotalCount] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { toast } = useToast()

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0]
    if (selectedFile) {
      const validTypes = ["text/plain", "text/csv", "application/vnd.ms-excel"]
      if (
        validTypes.includes(selectedFile.type) ||
        selectedFile.name.endsWith(".csv") ||
        selectedFile.name.endsWith(".txt")
      ) {
        setFile(selectedFile)
        setResults([])
        setProgress(0)
        setProcessedCount(0)
        setTotalCount(0)
      } else {
        toast({
          title: "Invalid file type",
          description: "Please upload a CSV or TXT file",
          variant: "destructive",
        })
      }
    }
  }

  const processAddresses = async () => {
    if (!file) return

    setIsProcessing(true)
    setProgress(0)
    setResults([])

    try {
      const text = await file.text()
      const addresses = text
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line.length > 0)

      setTotalCount(addresses.length)
      const processedResults: AnalyzedAddress[] = []

      for (let i = 0; i < addresses.length; i++) {
        const address = addresses[i]

        try {
          const response = await fetch("/api/lookup-address", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ query: address }),
          })

          if (response.ok) {
            const data = await response.json()
            const result = data.results?.[0]

            if (result) {
              processedResults.push({
                original: address,
                ...result,
                status: "success",
              })
            } else {
              processedResults.push({
                original: address,
                formatted_address: address,
                state: "Unknown",
                lga: "Unknown",
                confidence: 0,
                address_type: "Unknown",
                status: "error",
                error: "No results found",
              })
            }
          } else {
            processedResults.push({
              original: address,
              formatted_address: address,
              state: "Unknown",
              lga: "Unknown",
              confidence: 0,
              address_type: "Unknown",
              status: "error",
              error: "API error",
            })
          }
        } catch (error) {
          processedResults.push({
            original: address,
            formatted_address: address,
            state: "Unknown",
            lga: "Unknown",
            confidence: 0,
            address_type: "Unknown",
            status: "error",
            error: "Processing failed",
          })
        }

        setProcessedCount(i + 1)
        setProgress(((i + 1) / addresses.length) * 100)
        setResults([...processedResults])

        // Small delay to prevent overwhelming the API
        await new Promise((resolve) => setTimeout(resolve, 100))
      }

      toast({
        title: "Processing complete",
        description: `Analyzed ${addresses.length} addresses successfully`,
      })
    } catch (error) {
      toast({
        title: "Error processing file",
        description: "Failed to read or process the uploaded file",
        variant: "destructive",
      })
    } finally {
      setIsProcessing(false)
    }
  }

  const downloadResults = () => {
    if (results.length === 0) return

    const csvContent = [
      "Original Address,Formatted Address,State,LGA,Latitude,Longitude,Confidence,Address Type,Status,Error",
      ...results.map((result) =>
        [
          `"${result.original}"`,
          `"${result.formatted_address}"`,
          `"${result.state}"`,
          `"${result.lga}"`,
          result.coordinates?.lat || "",
          result.coordinates?.lng || "",
          result.confidence,
          `"${result.address_type}"`,
          result.status,
          `"${result.error || ""}"`,
        ].join(","),
      ),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `analyzed_addresses_${new Date().toISOString().split("T")[0]}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const successCount = results.filter((r) => r.status === "success").length
  const errorCount = results.filter((r) => r.status === "error").length

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="text-center">
        <h3 className="text-lg md:text-xl font-semibold text-foreground mb-2">Bulk Address Analysis</h3>
        <p className="text-sm md:text-base text-muted-foreground">
          Upload a CSV or TXT file with addresses (one per line) for AI analysis
        </p>
      </div>

      {/* File Upload */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base md:text-lg">Upload File</CardTitle>
          <CardDescription className="text-xs md:text-sm">
            Supported formats: CSV, TXT (one address per line)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 md:space-y-4">
            <div
              className="border-2 border-dashed border-border rounded-lg p-4 md:p-6 text-center cursor-pointer hover:border-primary/50 transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-6 h-6 md:w-8 md:h-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm md:text-base text-muted-foreground">
                {file ? file.name : "Click to upload or drag and drop"}
              </p>
              <p className="text-xs text-muted-foreground mt-1">CSV or TXT files only</p>
            </div>

            <input ref={fileInputRef} type="file" accept=".csv,.txt" onChange={handleFileSelect} className="hidden" />

            <div className="flex flex-col sm:flex-row gap-2">
              <Button
                onClick={processAddresses}
                disabled={!file || isProcessing}
                className="flex-1 h-8 md:h-10 text-xs md:text-sm"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-3 h-3 md:w-4 md:h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <FileText className="w-3 h-3 md:w-4 md:h-4 mr-2" />
                    Analyze Addresses
                  </>
                )}
              </Button>

              <Button
                onClick={downloadResults}
                disabled={results.length === 0}
                variant="outline"
                className="flex-1 sm:flex-none h-8 md:h-10 text-xs md:text-sm bg-transparent"
              >
                <Download className="w-3 h-3 md:w-4 md:h-4 mr-2" />
                Download Results
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Progress */}
      {isProcessing && (
        <Card>
          <CardContent className="pt-4 md:pt-6">
            <div className="space-y-2">
              <div className="flex justify-between text-xs md:text-sm">
                <span>Processing addresses...</span>
                <span>
                  {processedCount} / {totalCount}
                </span>
              </div>
              <Progress value={progress} className="h-1 md:h-2" />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Results Summary */}
      {results.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base md:text-lg">Analysis Results</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge variant="default" className="text-xs">
                <CheckCircle className="w-3 h-3 mr-1" />
                {successCount} Successful
              </Badge>
              <Badge variant="destructive" className="text-xs">
                <AlertCircle className="w-3 h-3 mr-1" />
                {errorCount} Failed
              </Badge>
              <Badge variant="outline" className="text-xs">
                Total: {results.length}
              </Badge>
            </div>

            <div className="max-h-48 md:max-h-64 overflow-y-auto space-y-2">
              {results.slice(0, 10).map((result, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-2 md:p-3 bg-muted/30 rounded-lg text-xs md:text-sm"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{result.original}</p>
                    {result.status === "success" ? (
                      <p className="text-muted-foreground truncate">
                        {result.state}, {result.lga} • {Math.round(result.confidence * 100)}%
                      </p>
                    ) : (
                      <p className="text-destructive truncate">{result.error}</p>
                    )}
                  </div>
                  <Badge variant={result.status === "success" ? "default" : "destructive"} className="ml-2 text-xs">
                    {result.status === "success" ? "Success" : "Error"}
                  </Badge>
                </div>
              ))}
              {results.length > 10 && (
                <p className="text-center text-xs md:text-sm text-muted-foreground py-2">
                  ... and {results.length - 10} more results
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
