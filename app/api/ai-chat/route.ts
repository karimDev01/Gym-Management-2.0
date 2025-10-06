import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    // Call Ollama API
    const ollamaResponse = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama3.1:8b", // or whichever model you have (e.g. "mistral", "gemma", etc.)
        prompt: `
You are a helpful AI assistant for a gym management system. You can help with:
- Workout plans and exercise recommendations
- Nutrition and diet advice
- Gym operations and management tips
- Fitness goals and motivation
- Equipment usage and safety

Be friendly, professional, and provide practical advice. Keep responses concise but informative.

User: ${message}
        `,
        stream: false, // disable streaming for simplicity
      }),
    })

    if (!ollamaResponse.ok) {
      const errText = await ollamaResponse.text()
      console.error("Ollama API error:", errText)
      return NextResponse.json({ error: "Ollama API request failed" }, { status: 500 })
    }

    const data = await ollamaResponse.json()

    // Ollama responses typically have a `.response` field
    return NextResponse.json({ response: data.response })
  } catch (error) {
    console.error("AI chat error:", error)
    return NextResponse.json({ error: "Failed to generate response" }, { status: 500 })
  }
}
