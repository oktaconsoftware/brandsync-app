import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Maintain a pooled singleton transporter for instantaneous SMTP delivery
let cachedTransporter = null;

function getTransporter() {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASSWORD || process.env.SMTP_PASS;
  const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
  const smtpPort = parseInt(process.env.SMTP_PORT || "465", 10);
  const smtpSecure = smtpPort === 465;

  if (!smtpUser || !smtpPass) {
    return null;
  }

  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      pool: true, // Persistent connection pool (prevents repeated slow TLS handshakes)
      maxConnections: 5,
      maxMessages: 100,
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
      connectionTimeout: 10000,
      greetingTimeout: 5000,
      socketTimeout: 15000,
    });
  }

  return cachedTransporter;
}

export async function POST(req) {
  try {
    const { email, name, role, formattedId, pdfBase64 } = await req.json();

    if (!email) {
      return NextResponse.json(
        { error: "Recipient email address is required" },
        { status: 400 }
      );
    }

    const transporter = getTransporter();
    if (!transporter) {
      return NextResponse.json(
        {
          error:
            "SMTP is not configured. Please add SMTP_USER and SMTP_PASSWORD to your .env.local file.",
          isConfigError: true,
        },
        { status: 500 }
      );
    }

    const smtpUser = process.env.SMTP_USER;
    const safeName = name || "BrandSync Member";
    const cleanFileName = `BrandSync-ID-Pass-${safeName.replace(/[^a-zA-Z0-9]/g, "_")}.pdf`;

    // High-speed HTML template
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }
          .card { max-width: 580px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
          .header { background: #0f172a; padding: 28px 32px; text-align: center; }
          .header h1 { color: #ffffff; margin: 0; font-size: 22px; font-weight: 800; letter-spacing: -0.5px; }
          .header p { color: #94a3b8; margin: 6px 0 0 0; font-size: 13px; }
          .body { padding: 32px; }
          .welcome { font-size: 16px; font-weight: 600; color: #0f172a; margin-bottom: 12px; }
          .lead { font-size: 14px; line-height: 1.6; color: #475569; margin-bottom: 24px; }
          .details-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-bottom: 24px; }
          .details-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #edf2f7; font-size: 13px; }
          .details-row:last-child { border-bottom: none; }
          .details-label { font-weight: 600; color: #64748b; }
          .details-value { font-weight: 700; color: #0f172a; font-family: monospace; }
          .attachment-note { background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 10px; padding: 14px 18px; margin-bottom: 24px; font-size: 13px; color: #1e40af; }
          .footer { background: #f8fafc; border-top: 1px solid #e2e8f0; padding: 20px 32px; text-align: center; font-size: 11px; color: #94a3b8; line-height: 1.5; }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="header">
            <h1>BrandSync Technologies</h1>
            <p>Official Credential &amp; Identification Issuance</p>
          </div>
          <div class="body">
            <div class="welcome">Hello ${safeName},</div>
            <div class="lead">
              Congratulations! Your official <strong>${role || "BrandSync Representative"}</strong> appointment and authorization have been confirmed.
            </div>

            <div class="details-box">
              <div class="details-row">
                <span class="details-label">Full Name:</span>
                <span class="details-value">${safeName}</span>
              </div>
              <div class="details-row">
                <span class="details-label">Assigned Role:</span>
                <span class="details-value">${role || "Representative"}</span>
              </div>
              <div class="details-row">
                <span class="details-label">Employee / Member ID:</span>
                <span class="details-value">${formattedId || "BS-OFFICIAL"}</span>
              </div>
              <div class="details-row">
                <span class="details-label">Official Email:</span>
                <span class="details-value">${email}</span>
              </div>
            </div>

            <div class="attachment-note">
              📄 <strong>Attached:</strong> Your official high-resolution ID Pass (PDF) has been attached to this email. You can download, print, or keep it on your mobile device.
            </div>

            <p style="font-size: 13px; color: #64748b; line-height: 1.5; margin: 0;">
              If you have any questions regarding your access or onboarding, please reach out to your administrator.
            </p>
          </div>
          <div class="footer">
            © ${new Date().getFullYear()} BrandSync Technologies Pvt. Ltd. All rights reserved.<br />
            This is an automated system message. Please do not reply directly to this email.
          </div>
        </div>
      </body>
      </html>
    `;

    // Process attachments
    const attachments = [];
    if (pdfBase64) {
      const cleanBase64 = pdfBase64.includes("base64,")
        ? pdfBase64.split("base64,")[1]
        : pdfBase64;

      attachments.push({
        filename: cleanFileName,
        content: Buffer.from(cleanBase64, "base64"),
        contentType: "application/pdf",
      });
    }

    // Fast send
    const info = await transporter.sendMail({
      from: `"BrandSync Technologies" <${smtpUser}>`,
      to: email,
      subject: `Official BrandSync ID Pass — ${safeName}`,
      html: htmlContent,
      attachments,
    });

    return NextResponse.json({
      success: true,
      messageId: info.messageId,
      message: `ID Pass successfully sent to ${email}`,
    });
  } catch (error) {
    console.error("Send ID Card Email Error:", error);
    // Invalidate cached transporter on auth/connection error to reconnect fresh
    cachedTransporter = null;
    return NextResponse.json(
      { error: error.message || "Failed to send email" },
      { status: 500 }
    );
  }
}
