import { createTransport } from "nodemailer"

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")

const formatRow = (label, value) => {
  const safe = value && String(value).trim() ? escapeHtml(value) : "Not Provided"
  return `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #E8E4DD;width:180px;color:#777777;font-size:14px;">${label}</td>
      <td style="padding:10px 0;border-bottom:1px solid #E8E4DD;color:#222222;font-size:14px;">${safe}</td>
    </tr>`
}

const buildEmailHtml = (data) => {
  const submittedAt = escapeHtml(
    new Date().toLocaleString("en-IN", { dateStyle: "full", timeStyle: "short" })
  )

  return `<!doctype html>
<html>
  <body style="margin:0;padding:0;background:#F8F6F2;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F8F6F2;padding:24px 0;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#FFFFFF;border-radius:8px;overflow:hidden;border:1px solid #E8E4DD;">
            <tr>
              <td style="background:#171717;padding:28px 32px;">
                <p style="margin:0;color:#B79B78;font-size:12px;letter-spacing:3px;text-transform:uppercase;">8 Hands Photography</p>
                <h1 style="margin:8px 0 0;color:#FFFFFF;font-size:24px;">New Customer Enquiry</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 32px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  ${formatRow("Full Name", data.fullName)}
                  ${formatRow("Email Address", data.email)}
                  ${formatRow("Phone Number", data.phone)}
                  ${formatRow("Photography Service", data.service)}
                  ${formatRow("Event Date", data.eventDate)}
                  ${formatRow("Event Location", data.location)}
                  ${formatRow("Estimated Budget", data.budget)}
                </table>
                <p style="margin:20px 0 6px;color:#777777;font-size:13px;text-transform:uppercase;letter-spacing:1px;">Message</p>
                <p style="margin:0;padding:16px;background:#F8F6F2;border-left:3px solid #B79B78;color:#222222;font-size:14px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(data.message)}</p>
                <p style="margin:20px 0 0;color:#999999;font-size:12px;">Submitted: ${submittedAt}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 32px;background:#F8F6F2;border-top:1px solid #E8E4DD;">
                <a href="mailto:${escapeHtml(data.email)}?subject=${encodeURIComponent(
                  "Re: Your Photography Enquiry – 8 Hands Photography"
                )}" style="display:inline-block;background:#171717;color:#FFFFFF;text-decoration:none;padding:12px 22px;border-radius:999px;font-size:14px;">Reply to Customer</a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`
}

let transporter

function getTransporter() {
  if (transporter) return transporter

  const host = process.env.SMTP_HOST
  const port = Number(process.env.SMTP_PORT) || 587
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  const secure = process.env.SMTP_SECURE === "true"

  if (!host || !user || !pass) {
    throw new Error("SMTP service is not configured.")
  }

  transporter = createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  })

  return transporter
}

export async function sendContactEmail(data) {
  const from = process.env.CONTACT_FROM_EMAIL
  const to = process.env.CONTACT_RECEIVER_EMAIL

  if (!from || !to) {
    throw new Error("Email service is not configured.")
  }

  const transport = getTransporter()

  await transport.sendMail({
    from,
    to,
    replyTo: data.email,
    subject: "New Customer Enquiry | 8 Hands Photography",
    html: buildEmailHtml(data),
  })

  return true
}
