import { type NextRequest, NextResponse } from "next/server"
import { generateObject } from "ai"
import { groq } from "@ai-sdk/groq"
import { z } from "zod"

const AddressResultSchema = z.object({
  results: z.array(
    z.object({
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
    const { query } = await request.json()

    if (!query || typeof query !== "string") {
      return NextResponse.json({ error: "Query is required" }, { status: 400 })
    }

    const { object } = await generateObject({
      model: groq("meta-llama/llama-4-scout-17b-16e-instruct"),
      schema: AddressResultSchema,
      prompt: `You are an expert Nigerian address lookup system. Given a user's address query, provide accurate Nigerian address information.

Query: "${query}"

Instructions:
- Parse the query and identify Nigerian locations
- Provide formatted addresses with proper Nigerian address structure
- Include the correct Nigerian state and Local Government Area (LGA)
- ALWAYS provide coordinates for locations when possible - use precise coordinates for known places
- Assign confidence scores based on how specific/recognizable the location is
- Classify the address type (residential, commercial, landmark, government, educational, etc.)
- Handle variations in spelling and common abbreviations
- If the query is ambiguous, provide multiple possible matches
- Focus on real Nigerian locations and administrative divisions

Nigerian States: Abia, Adamawa, Akwa Ibom, Anambra, Bauchi, Bayelsa, Benue, Borno, Cross River, Delta, Ebonyi, Edo, Ekiti, Enugu, FCT (Abuja), Gombe, Imo, Jigawa, Kaduna, Kano, Katsina, Kebbi, Kogi, Kwara, Lagos, Nasarawa, Niger, Ogun, Ondo, Osun, Oyo, Plateau, Rivers, Sokoto, Taraba, Yobe, Zamfara

Major Cities Coordinates (use these precise coordinates):
- Lagos (Victoria Island): 6.4281, 3.4219
- Lagos (Ikeja): 6.6018, 3.3515
- Lagos (Surulere): 6.4969, 3.3481
- Abuja (Wuse 2): 9.0579, 7.4951
- Abuja (Garki): 9.0415, 7.4898
- Abuja (Maitama): 9.0982, 7.4951
- Kano (City): 12.0022, 8.5920
- Ibadan (UI): 7.4478, 3.9012
- Port Harcourt: 4.8156, 7.0498
- Benin City: 6.3350, 5.6037
- Kaduna: 10.5222, 7.4383
- Jos: 9.8965, 8.8583
- Enugu: 6.5244, 7.5086
- Calabar: 4.9517, 8.3220

For any location query, try to provide the most accurate coordinates possible. If exact coordinates aren't known, estimate based on the general area within the state/LGA.

Return 1-5 most relevant results with coordinates whenever possible.`,
    })

    return NextResponse.json(object)
  } catch (error) {
    console.error("Address lookup error:", error)
    return NextResponse.json({ error: "Failed to lookup address" }, { status: 500 })
  }
}
