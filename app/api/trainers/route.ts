import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const trainers = await prisma.trainer.findMany({
      orderBy: { createdAt: "desc" },
    })
    return NextResponse.json(trainers)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch trainers" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone } = await request.json()

    if (!name || !email || !phone) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    const trainer = await prisma.trainer.create({
      data: { name, email, phone },
    })

    return NextResponse.json(trainer, { status: 201 })
  } catch (error: any) {
    if (error.code === "P2002") {
      return NextResponse.json({ error: "Email already exists" }, { status: 400 })
    }
    return NextResponse.json({ error: "Failed to create trainer" }, { status: 500 })
  }
}
