import { NextResponse } from "next/server"
import { z } from "zod"
import { profile } from "@/data/portfolio"

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(200),
  subject: z.string().trim().max(200).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Message should be at least 10 characters")
    .max(5000),
})

export async function POST(request: Request) {
  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body" },
      { status: 400 }
    )
  }

  const parsed = contactSchema.safeParse(payload)
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check the form and try again." },
      { status: 400 }
    )
  }

  const { name, email, subject, message } = parsed.data
  const apiKey = process.env.RESEND_API_KEY

  if (!apiKey) {
    return NextResponse.json(
      { ok: true, delivered: false, reason: "not-configured" },
      { status: 202 }
    )
  }

  const to = process.env.CONTACT_TO_EMAIL ?? profile.email
  const from =
    process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>"

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: email,
        subject: subject || `New message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    })

    if (!response.ok) {
      return NextResponse.json(
        { ok: false, error: "Could not send your message. Please email me." },
        { status: 502 }
      )
    }

    return NextResponse.json({ ok: true, delivered: true })
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not send your message. Please email me." },
      { status: 502 }
    )
  }
}
