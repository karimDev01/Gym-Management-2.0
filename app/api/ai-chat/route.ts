import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    const { text } = await generateText({
      model: "openai/gpt-4o-mini",
      system: `You are a helpful AI assistant for a gym management system. You can help with:
- Workout plans and exercise recommendations
- Nutrition and diet advice
- Gym operations and management tips
- Fitness goals and motivation
- Equipment usage and safety

Be friendly, professional, and provide practical advice. Keep responses concise but informative.`,
      prompt: message,
    })

    return NextResponse.json({ response: text })
  } catch (error) {
    console.error("AI chat error:", error)
    return NextResponse.json({ error: "Failed to generate response" }, { status: 500 })
  }
}
