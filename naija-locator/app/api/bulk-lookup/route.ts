import { type NextRequest, NextResponse } from "next/server"
import { generateObject } from "ai"
import { groq } from "@ai-sdk/groq"
import { z } from "zod"

const BulkAddressResultSchema = z.object({
  results: z.array(
    z.object({
      original_query: z.string().describe("Original address query"),
      formatted_address: z.string().describe("Complete formatted address"),
      state: z.string().describe("Nigerian state name"),
      lga: z.string().describe("Local Government Area"),
      coordinates: z
        .object({
          lat: z.number(),
          lng: z.number(),
        })
        .optional()
        .describe("Approximate coordinates if known"),
      confidence: z.number().min(0).max(1).describe("Confidence score 0-1"),
      address_type: z.string().describe("Type of location (residential, commercial, landmark, etc.)"),
    }),
  ),
})

export async function POST(request: NextRequest) {
  try {
    const { addresses } = await request.json()

    if (!addresses || !Array.isArray(addresses)) {
      return NextResponse.json({ error: "Addresses array is required" }, { status: 400 })
    }

    // Process in batches to avoid overwhelming the AI
    const batchSize = 5
    const allResults = []

    for (let i = 0; i < addresses.length; i += batchSize) {
      const batch = addresses.slice(i, i + batchSize)

      const { object } = await generateObject({
        model: groq("meta-llama/llama-4-scout-17b-16e-instruct"),
        schema: BulkAddressResultSchema,
        prompt: `You are an expert Nigerian address lookup system. Process these ${batch.length} address queries and provide accurate Nigerian address information for each.

Addresses to process:
${batch.map((addr, idx) => `${idx + 1}. ${addr}`).join("\n")}

Instructions:
- Process each address query individually
- Provide formatted addresses with proper Nigerian address structure
- Include the correct Nigerian state and Local Government Area (LGA)
- ALWAYS provide coordinates for locations when possible - use precise coordinates for known places
- Assign confidence scores based on how specific/recognizable the location is
- Classify the address type (residential, commercial, landmark, government, educational, etc.)
- Handle variations in spelling and common abbreviations
- If a query is ambiguous, provide the most likely match
- Focus on real Nigerian locations and administrative divisions

Nigerian States: Abia, Adamawa, Akwa Ibom, Anambra, Bauchi, Bayelsa, Benue, Borno, Cross River, Delta, Ebonyi, Edo, Ekiti, Enugu, FCT (Abuja), Gombe, Imo, Jigawa, Kaduna, Kano, Katsina, Kebbi, Kogi, Kwara, Lagos, Nasarawa, Niger, Ogun, Ondo, Osun, Oyo, Plateau, Rivers, Sokoto, Taraba, Yobe, Zamfara

Major Cities Coordinates (use these precise coordinates):
- Lagos (Victoria Island): 6.4281, 3.4219
- Lagos (Ikeja): 6.6018, 3.3515
- Abuja (Wuse 2): 9.0579, 7.4951
- Kano (City): 12.0022, 8.5920
- Port Harcourt: 4.8156, 7.0498

Return exactly ${batch.length} results, one for each input address.`,
      })

      allResults.push(...object.results)
    }

    return NextResponse.json({ results: allResults })
  } catch (error) {
    console.error("Bulk address lookup error:", error)
    return NextResponse.json({ error: "Failed to process bulk addresses" }, { status: 500 })
  }
}
