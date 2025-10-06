import nodemailer from "nodemailer"

// Create reusable transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
})

export interface EmailOptions {
  to: string
  subject: string
  html: string
  attachments?: Array<{
    filename: string
    content: string
    encoding?: string
  }>
}

export async function sendEmail(options: EmailOptions) {
  try {
    const info = await transporter.sendMail({
      from: `"${process.env.GYM_NAME || "Gym Management"}" <${process.env.EMAIL_USER}>`,
      to: options.to,
      subject: options.subject,
      html: options.html,
      attachments: options.attachments,
    })
    return { success: true, messageId: info.messageId }
  } catch (error) {
    console.error("Email sending failed:", error)
    return { success: false, error: error instanceof Error ? error.message : "Unknown error" }
  }
}

export function generateInvoiceHTML(data: {
  invoiceNumber: string
  memberName: string
  memberEmail: string
  memberPhone: string
  membershipName: string
  amount: number
  purchaseDate: string
  startDate: string
  endDate: string
  trainerName?: string
  paymentMethod: string
}) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .invoice-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
        .detail-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee; }
        .detail-label { font-weight: bold; color: #666; }
        .detail-value { color: #333; }
        .total { background: #667eea; color: white; padding: 15px; border-radius: 8px; margin-top: 20px; text-align: center; font-size: 24px; font-weight: bold; }
        .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>💪 ${process.env.GYM_NAME || "Gym Management"}</h1>
          <p>Membership Invoice</p>
        </div>
        <div class="content">
          <h2>Invoice #${data.invoiceNumber}</h2>
          <div class="invoice-details">
            <div class="detail-row">
              <span class="detail-label">Member Name:</span>
              <span class="detail-value">${data.memberName}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Email:</span>
              <span class="detail-value">${data.memberEmail}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Phone:</span>
              <span class="detail-value">${data.memberPhone}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Membership Plan:</span>
              <span class="detail-value">${data.membershipName}</span>
            </div>
            ${
              data.trainerName
                ? `
            <div class="detail-row">
              <span class="detail-label">Personal Trainer:</span>
              <span class="detail-value">${data.trainerName}</span>
            </div>
            `
                : ""
            }
            <div class="detail-row">
              <span class="detail-label">Purchase Date:</span>
              <span class="detail-value">${data.purchaseDate}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Membership Period:</span>
              <span class="detail-value">${data.startDate} to ${data.endDate}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Payment Method:</span>
              <span class="detail-value">${data.paymentMethod}</span>
            </div>
          </div>
          <div class="total">
            Total Amount: ₹${data.amount.toLocaleString("en-IN")}
          </div>
          <div class="footer">
            <p>Thank you for choosing us! 🎉</p>
            <p>For any queries, please contact us at ${process.env.EMAIL_USER}</p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `
}
