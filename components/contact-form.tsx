"use client"

import { useState } from "react"
import { profile } from "@/lib/content"

type Status = { kind: "idle" | "sending" | "sent" } | { kind: "error"; text: string }

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" })

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus({ kind: "sending" })
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => null)
        throw new Error(data?.error)
      }
      form.reset()
      setStatus({ kind: "sent" })
    } catch (err) {
      const reason = err instanceof Error && err.message ? err.message : "The message was not sent."
      setStatus({ kind: "error", text: `${reason} You can also write to ${profile.email}.` })
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="font-semibold">
          Your name
          <input className="field font-normal" name="name" autoComplete="name" maxLength={100} required />
        </label>
        <label className="font-semibold">
          Your email
          <input className="field font-normal" name="email" type="email" autoComplete="email" maxLength={254} required />
        </label>
      </div>
      <label className="font-semibold">
        Subject
        <input className="field font-normal" name="subject" maxLength={200} required />
      </label>
      <label className="font-semibold">
        Message
        <textarea className="field font-normal" name="message" rows={5} maxLength={5000} required />
      </label>
      {/* Hidden from people; bots that fill every field give themselves away. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button className="btn btn-solid" disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Sending" : "Send message"}
        </button>
        <p role="status" className={status.kind === "error" ? "text-brick" : "text-paddy"}>
          {status.kind === "sent" && "Message sent. I'll reply by email."}
          {status.kind === "error" && status.text}
        </p>
      </div>
    </form>
  )
}
