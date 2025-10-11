import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import nodemailer from "nodemailer"

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ memberId: string }> }
) {
  try {
    const { memberId } = await params
    const { message, subject } = await request.json()

    // Validate input
    if (!subject || !message) {
      return NextResponse.json(
        { error: "Both subject and message are required." },
        { status: 400 }
      )
    }

    // Find the member
    const member = await prisma.member.findUnique({
      where: { id: memberId },
    })

    if (!member) {
      return NextResponse.json({ error: "Member not found" }, { status: 404 })
    }

    // Check environment variables
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.error("[v0] Missing EMAIL_USER or EMAIL_PASS in environment variables.")
      return NextResponse.json(
        { error: "Email configuration is missing. Please check environment variables." },
        { status: 500 }
      )
    }

    // Create Nodemailer transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // Gmail address
        pass: process.env.EMAIL_PASS, // Gmail App Password
      },
    })

    // Prepare email details
    const mailOptions = {
      from: `"Gym Management Studio" <${process.env.EMAIL_USER}>`,
      to: member.email,
      subject,
      text: message,
     html: `
  <div style="font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f4f4; padding: 40px 0; margin: 0;">
    <table role="presentation" style="max-width: 600px; margin: auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08);">
      <tr>
        <td style="background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%); padding: 24px 0; text-align: center; color: #fff;">
          <h1 style="margin: 0; font-size: 28px; letter-spacing: 1px;">🏋️‍♂️ Gym Management Studio</h1>
          <p style="margin: 8px 0 0; font-size: 16px;">Stay Fit. Stay Strong. Stay Connected.</p>
        </td>
      </tr>
      <tr>
        <td style="padding: 32px;">
          <h2 style="color: #333; margin-bottom: 16px; text-align: center; font-size: 22px;">${subject}</h2>
          <p style="font-size: 16px; line-height: 1.6; color: #555;">
            ${message}
          </p>

          <div style="text-align: center; margin-top: 30px;">
            <a href="#" style="background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
              color: #fff; text-decoration: none; padding: 12px 28px; border-radius: 8px;
              display: inline-block; font-weight: 600; transition: background 0.3s ease-in-out;">
              Visit Our Website
            </a>
          </div>

          <div style="margin-top: 40px; text-align: center;">
            <div style="display: inline-block; padding: 12px 24px; background: #f9fafc; border-radius: 50px; font-size: 14px; color: #666; font-style: italic;">
              💪 "Discipline is the bridge between goals and achievement."
            </div>
          </div>
        </td>
      </tr>
      <tr>
        <td style="background: #f8f8f8; padding: 16px; text-align: center; font-size: 13px; color: #888;">
          <p style="margin: 4px 0;">© ${new Date().getFullYear()} Gym Management Studio</p>
          <p style="margin: 0;">You are receiving this email because you’re a valued member of our gym.</p>
        </td>
      </tr>
    </table>
  </div>
`,

    }

    // Send the email
    const info = await transporter.sendMail(mailOptions)

    console.log("[v0] Email sent successfully:", {
      to: member.email,
      subject,
      response: info.response,
    })

    return NextResponse.json({
      success: true,
      message: "Email sent successfully",
      recipient: {
        name: member.name,
        email: member.email,
      },
    })
  } catch (error: any) {
    console.error("[v0] Error sending email:", error)
    return NextResponse.json(
      { error: "Failed to send email. Please try again later." },
      { status: 500 }
    )
  }
}
