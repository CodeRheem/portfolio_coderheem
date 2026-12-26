"use client"

import { useState } from "react"
import type { FormEvent } from "react"
import { CircleNotch, PaperPlaneTilt } from "@phosphor-icons/react/dist/ssr"
import { toast } from "sonner"
import { profile } from "@/data/portfolio"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

const labelClass =
  "mb-1 font-mono text-[10px] font-medium tracking-[0.16em] text-muted-foreground uppercase"

const fieldClass =
  "h-11 rounded-none border-0 border-b border-input bg-transparent px-0 text-sm shadow-none transition-[border-color,background-color,color] placeholder:text-muted-foreground/55 focus-visible:border-primary focus-visible:ring-0 dark:bg-transparent dark:focus-visible:border-primary aria-invalid:border-destructive max-sm:rounded-xl max-sm:border max-sm:border-input/70 max-sm:bg-background/55 max-sm:px-3.5 max-sm:focus-visible:border-primary max-sm:focus-visible:bg-background"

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
    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
      <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2 sm:gap-y-5">
        <div>
          <Label htmlFor="name" className={labelClass}>
            Name
          </Label>
          <Input
            id="name"
            name="name"
            placeholder="Your name"
            autoComplete="name"
            required
            className={fieldClass}
          />
        </div>
        <div>
          <Label htmlFor="email" className={labelClass}>
            Email
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@company.com"
            autoComplete="email"
            required
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <Label htmlFor="subject" className={labelClass}>
          Subject
        </Label>
        <Input
          id="subject"
          name="subject"
          placeholder="What can I help with?"
          className={fieldClass}
        />
      </div>

      <div>
        <Label htmlFor="message" className={labelClass}>
          Message
        </Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Tell me about your project, timeline, and goals..."
          className={`${fieldClass} min-h-32 resize-none py-2.5`}
          required
        />
      </div>

      <div className="pt-0.5 sm:pt-1">
        <Button
          type="submit"
          size="lg"
          disabled={pending}
          className="w-full sm:w-auto sm:min-w-52"
        >
          {pending ? (
            <CircleNotch weight="bold" className="animate-spin" />
          ) : (
            <PaperPlaneTilt weight="bold" />
          )}
          {pending ? "Sending..." : "Send message"}
        </Button>
      </div>
    </form>
  )
}
