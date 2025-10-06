import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { calculateEndDate, generateInvoiceNumber } from "@/lib/utils"
import { sendEmail, generateInvoiceHTML } from "@/lib/email"

export async function POST(request: NextRequest) {
  try {
    const { memberId, membershipId, trainerId, paymentMethod } = await request.json()

    if (!memberId || !membershipId) {
      return NextResponse.json({ error: "Member and membership are required" }, { status: 400 })
    }

    const membership = await prisma.membership.findUnique({
      where: { id: membershipId },
    })

    if (!membership) {
      return NextResponse.json({ error: "Membership not found" }, { status: 404 })
    }

    const startDate = new Date()
    const endDate = calculateEndDate(startDate, membership.durationDays)
    const invoiceNumber = generateInvoiceNumber()

    const purchase = await prisma.membershipBuy.create({
      data: {
        memberId,
        membershipId,
        trainerId: trainerId || null,
        startDate,
        endDate,
        amountPaid: membership.price,
        paymentMethod: paymentMethod || "Cash",
        status: "Active",
        invoiceNumber,
      },
      include: {
        member: true,
        membership: true,
        trainer: true,
      },
    })

    try {
      const invoiceHTML = generateInvoiceHTML({
        invoiceNumber: purchase.invoiceNumber,
        memberName: purchase.member.name,
        memberEmail: purchase.member.email,
        memberPhone: purchase.member.phone,
        membershipName: purchase.membership.name,
        amount: purchase.amountPaid,
        purchaseDate: purchase.purchaseDate.toLocaleDateString("en-IN"),
        startDate: purchase.startDate.toLocaleDateString("en-IN"),
        endDate: purchase.endDate.toLocaleDateString("en-IN"),
        trainerName: purchase.trainer?.name,
        paymentMethod: purchase.paymentMethod || "Cash",
      })

      await sendEmail({
        to: purchase.member.email,
        subject: `Membership Invoice - ${purchase.invoiceNumber}`,
        html: invoiceHTML,
      })
    } catch (emailError) {
      console.error("Failed to send invoice email:", emailError)
      // Don't fail the purchase if email fails
    }

    return NextResponse.json(purchase, { status: 201 })
  } catch (error) {
    console.error("Purchase error:", error)
    return NextResponse.json({ error: "Failed to create purchase" }, { status: 500 })
  }
}

export async function GET() {
  try {
    const purchases = await prisma.membershipBuy.findMany({
      include: {
        member: true,
        membership: true,
        trainer: true,
      },
      orderBy: { purchaseDate: "desc" },
    })
    return NextResponse.json(purchases)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch purchases" }, { status: 500 })
  }
}
