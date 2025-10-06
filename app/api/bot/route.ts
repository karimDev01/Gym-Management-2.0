import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    // Simple keyword-based responses using database data
    const lowerMessage = message.toLowerCase()

    // Count queries
    if (lowerMessage.includes("how many members") || lowerMessage.includes("member count")) {
      const count = await prisma.member.count()
      return NextResponse.json({
        response: `There are currently ${count} members registered in the gym.`,
      })
    }

    if (lowerMessage.includes("how many trainers") || lowerMessage.includes("trainer count")) {
      const count = await prisma.trainer.count()
      return NextResponse.json({
        response: `There are currently ${count} trainers available at the gym.`,
      })
    }

    if (lowerMessage.includes("how many memberships") || lowerMessage.includes("membership plans")) {
      const count = await prisma.membership.count()
      return NextResponse.json({
        response: `We offer ${count} different membership plans.`,
      })
    }

    // List queries
    if (lowerMessage.includes("list members") || lowerMessage.includes("show members")) {
      const members = await prisma.member.findMany({ take: 10 })
      const memberList = members.map((m) => `${m.name} (${m.email})`).join("\n")
      return NextResponse.json({
        response: `Here are our members:\n\n${memberList}${members.length === 10 ? "\n\n(Showing first 10)" : ""}`,
      })
    }

    if (lowerMessage.includes("list trainers") || lowerMessage.includes("show trainers")) {
      const trainers = await prisma.trainer.findMany({ take: 10 })
      const trainerList = trainers.map((t) => `${t.name} (${t.email})`).join("\n")
      return NextResponse.json({
        response: `Here are our trainers:\n\n${trainerList}${trainers.length === 10 ? "\n\n(Showing first 10)" : ""}`,
      })
    }

    if (lowerMessage.includes("list memberships") || lowerMessage.includes("show memberships")) {
      const memberships = await prisma.membership.findMany()
      const membershipList = memberships.map((m) => `${m.name} - $${m.price} (${m.duration})`).join("\n")
      return NextResponse.json({
        response: `Here are our membership plans:\n\n${membershipList}`,
      })
    }

    // Recent purchases
    if (lowerMessage.includes("recent purchases") || lowerMessage.includes("latest purchases")) {
      const purchases = await prisma.membershipBuy.findMany({
        take: 5,
        orderBy: { purchaseDate: "desc" },
        include: {
          member: true,
          membership: true,
          trainer: true,
        },
      })

      const purchaseList = purchases
        .map(
          (p) =>
            `${p.member.name} purchased ${p.membership.name}${p.trainer ? ` with trainer ${p.trainer.name}` : ""} on ${new Date(p.purchaseDate).toLocaleDateString()}`,
        )
        .join("\n")

      return NextResponse.json({
        response: `Recent purchases:\n\n${purchaseList}`,
      })
    }

    // Default response with help
    return NextResponse.json({
      response: `I can help you with information about the gym. Try asking:

• "How many members do we have?"
• "List all trainers"
• "Show membership plans"
• "Recent purchases"
• "How many trainers are available?"

What would you like to know?`,
    })
  } catch (error) {
    console.error("[v0] Chatbot error:", error)
    return NextResponse.json({ error: "Failed to process message" }, { status: 500 })
  }
}
