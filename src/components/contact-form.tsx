"use client"

import { useState } from "react"
import type { FormEvent } from "react"
import { Loader2, Send } from "lucide-react"
import { toast } from "sonner"
import { profile } from "@/data/portfolio"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function ContactForm() {
  const [pending, setPending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const values = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      subject: String(formData.get("subject") ?? ""),
      message: String(formData.get("message") ?? ""),
    }

    setPending(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      })
      const data = (await response.json()) as {
        ok: boolean
        delivered?: boolean
        error?: string
      }

      if (!response.ok || !data.ok) {
        throw new Error(data.error ?? "Something went wrong. Please try again.")
      }

      form.reset()

      if (data.delivered === false) {
        toast.success("Almost there", {
          description: "Opening your email app so you can send it directly.",
        })
        const subject = encodeURIComponent(
          values.subject || `New message from ${values.name}`
        )
        const body = encodeURIComponent(
          `${values.message}\n\n— ${values.name} (${values.email})`
        )
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      } else {
        toast.success("Message sent!", {
          description: "Thanks for reaching out — I'll get back to you soon.",
        })
      }
    } catch (error) {
      toast.error("Message not sent", {
        description:
          error instanceof Error ? error.message : "Please try again.",
      })
    } finally {
      setPending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
        <div className="space-y-1.5">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            placeholder="Your name"
            autoComplete="name"
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@company.com"
            autoComplete="email"
            required
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="subject">Subject</Label>
        <Input
          id="subject"
          name="subject"
          placeholder="What can I help with?"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Tell me about your project, timeline, and goals..."
          className="min-h-28"
          required
        />
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={pending}
        className="h-10 w-full rounded-full"
      >
        {pending ? <Loader2 className="animate-spin" /> : <Send />}
        {pending ? "Sending..." : "Send message"}
      </Button>

      <p className="text-center text-xs text-muted-foreground">
        Prefer email? Reach me at{" "}
        <a
          href={`mailto:${profile.email}`}
          className="font-medium text-brand hover:underline"
        >
          {profile.email}
        </a>
      </p>
    </form>
  )
}
