
import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const BUSINESS_EMAIL = "thakurstechnology.2025@gmail.com";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(request: Request) {
  try {
    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        { error: "Email service is not configured." },
        { status: 500 }
      );
    }

    const body = await request.json();

    const {
      formType,
      name,
      email,
      phone,
      service,
      budget,
      projectName,
      description,
      timeline,
      additionalInfo,
    } = body;

    if (
      !["contact", "quote"].includes(formType) ||
      typeof name !== "string" ||
      !name.trim() ||
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof description !== "string" ||
      !description.trim()
    ) {
      return NextResponse.json(
        { error: "Please provide valid enquiry details." },
        { status: 400 }
      );
    }

    const fields = [
      ["Name", name],
      ["Email", email],
      ["Phone", phone],
      ["Service", service],
      ["Budget", budget],
      ["Project Name", projectName],
      ["Project Details", description],
      ["Timeline", timeline],
      ["Additional Information", additionalInfo],
    ] as const;

    const details = fields
      .filter(([, value]) => typeof value === "string" && value.trim())
      .map(
        ([label, value]) =>
          `<tr>
            <td style="padding:10px;border-bottom:1px solid #e5e7eb;font-weight:600;">${label}</td>
            <td style="padding:10px;border-bottom:1px solid #e5e7eb;">${escapeHtml(value as string)}</td>
          </tr>`
      )
      .join("");

    const subject =
      formType === "quote"
        ? `New Project Quote Request — ${name.trim()}`
        : `New Website Enquiry — ${name.trim()}`;

    const { error } = await resend.emails.send({
      from: "Thakur's Technology <onboarding@resend.dev>",
      to: [BUSINESS_EMAIL],
      replyTo: email.trim(),
      subject,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:650px;margin:auto;color:#172033;">
          <h2 style="color:#1677e8;">${subject}</h2>
          <p>You have received a new enquiry through the Thakur's Technology website.</p>
          <table style="width:100%;border-collapse:collapse;">
            ${details}
          </table>
          <p style="margin-top:24px;color:#64748b;font-size:13px;">
            This message was submitted through your website enquiry form.
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);

      return NextResponse.json(
        { error: "Unable to send your enquiry right now." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Your enquiry has been sent successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Enquiry API error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
