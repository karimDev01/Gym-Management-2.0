import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function POST(request: NextRequest, { params }: { params: Promise<{ memberId: string }> }) {
  try {
    const { memberId } = await params
    const { message } = await request.json()

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    // Find the member
    const member = await prisma.member.findUnique({
      where: { id: memberId },
    })

    if (!member) {
      return NextResponse.json({ error: "Member not found" }, { status: 404 })
    }

    // In a real application, you would integrate with an email service like SendGrid, Resend, etc.
    // For now, we'll just log the email details
    console.log("[v0] Email would be sent to:", {
      to: member.email,
      name: member.name,
      message: message,
    })

    // Simulate email sending
    return NextResponse.json({
      success: true,
      message: "Email sent successfully",
      recipient: {
        name: member.name,
        email: member.email,
      },
    })
  } catch (error) {
    console.error("[v0] Error sending email:", error)
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 })
  }
}
