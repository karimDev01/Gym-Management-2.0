import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const memberships = await prisma.membership.findMany({
      orderBy: { createdAt: "desc" },
    })
    return NextResponse.json(memberships)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch memberships" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, price, durationDays, description, features } = await request.json()

    if (!name || !price || !durationDays) {
      return NextResponse.json({ error: "Name, price, and duration are required" }, { status: 400 })
    }

    const membership = await prisma.membership.create({
      data: {
        name,
        price: Number(price),
        durationDays: Number(durationDays),
        description: description || null,
        features: features || null,
        isActive: true,
      },
    })

    return NextResponse.json(membership, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create membership" }, { status: 500 })
  }
}
