import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const membership = await prisma.membership.findUnique({
      where: { id },
    })

    if (!membership) {
      return NextResponse.json({ error: "Membership not found" }, { status: 404 })
    }

    return NextResponse.json(membership)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch membership" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const { name, price, durationDays, description, features } = await request.json()

    const membership = await prisma.membership.update({
      where: { id },
      data: {
        name,
        price: Number(price),
        durationDays: Number(durationDays),
        description,
        features,
      },
    })

    return NextResponse.json(membership)
  } catch (error: any) {
    if (error.code === "P2025") {
      return NextResponse.json({ error: "Membership not found" }, { status: 404 })
    }
    return NextResponse.json({ error: "Failed to update membership" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    await prisma.membership.delete({
      where: { id },
    })

    return NextResponse.json({ success: true })
  } catch (error: any) {
    if (error.code === "P2025") {
      return NextResponse.json({ error: "Membership not found" }, { status: 404 })
    }
    return NextResponse.json({ error: "Failed to delete membership" }, { status: 500 })
  }
}
