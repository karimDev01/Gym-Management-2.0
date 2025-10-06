import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const trainer = await prisma.trainer.findUnique({
      where: { id },
    })

    if (!trainer) {
      return NextResponse.json({ error: "Trainer not found" }, { status: 404 })
    }

    return NextResponse.json(trainer)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch trainer" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const { name, email, phone } = await request.json()

    const trainer = await prisma.trainer.update({
      where: { id },
      data: { name, email, phone },
    })

    return NextResponse.json(trainer)
  } catch (error: any) {
    if (error.code === "P2002") {
      return NextResponse.json({ error: "Email already exists" }, { status: 400 })
    }
    if (error.code === "P2025") {
      return NextResponse.json({ error: "Trainer not found" }, { status: 404 })
    }
    return NextResponse.json({ error: "Failed to update trainer" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    await prisma.trainer.delete({
      where: { id },
    })

    return NextResponse.json({ success: true })
  } catch (error: any) {
    if (error.code === "P2025") {
      return NextResponse.json({ error: "Trainer not found" }, { status: 404 })
    }
    return NextResponse.json({ error: "Failed to delete trainer" }, { status: 500 })
  }
}
