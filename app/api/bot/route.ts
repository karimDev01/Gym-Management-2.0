import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    console.log("Incoming user message:", body)

    const webhookUrl =
      process.env.N8N_WEBHOOK_URL ||
      "http://localhost:5678/webhook/f800b0ec-4134-42bc-9245-a424c21294e2"

    const webhookResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user: body.message }),
    })

    // Try to read n8n response safely
    let responseText = ""
    try {
      
      responseText = await webhookResponse.text()
    console.log(responseText);
    
    } catch npm run dev
      console.error("Failed to read response body")
    }

    if (!responseText) {
      return NextResponse.json(
        { error: "Empty response from webhook" },
        { status: 502 }
      )
    }

    let responseData
    try {
      responseData = JSON.parse(responseText)
    } catch (err) {
      console.error("Webhook response not valid JSON:", responseText)
      return NextResponse.json(
        { error: "Webhook returned invalid JSON" },
        { status: 502 }
      )
    }

    console.log("Raw webhook response:", responseData)

    // Extract nested output
    const rawOutput = responseData?.[0]?.output
    if (!rawOutput) {
      return NextResponse.json(
        { error: "No output field in webhook response" },
        { status: 500 }
      )
    }

    // Parse inner stringified JSON
    let parsedOutput
    try {
      parsedOutput = JSON.parse(rawOutput)
    } catch (err) {
      console.warn("Inner output not JSON — returning as string")
      parsedOutput = { output: rawOutput }
    }

    // Create clean text summary for chatbot display
    const formatted =
      parsedOutput?.result && Array.isArray(parsedOutput.result)
        ? parsedOutput.result
            .map((m: any, i: number) => `${i + 1}. ${m.name} (${m.email})`)
            .join("\n")
        : parsedOutput?.output || "No data found."

    return NextResponse.json({ response: formatted })
  } catch (error) {
    console.error("Error in /api/bot:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
