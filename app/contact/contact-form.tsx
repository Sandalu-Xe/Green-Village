"use client";

import { GlassButton } from "@/components/liquid-glass";
import { useRef, useState, type FormEvent } from "react";

export function ContactForm() {
  const pending = useRef(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [notice, setNotice] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    pending.current = true;
    setStatus("sending");
    setNotice("Sending your message…");
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(fields)),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (typeof result.message !== "string") throw new Error("Invalid response");
      setNotice(result.message);
      setStatus(response.ok ? "success" : "error");
      if (response.ok) form.reset();
    } catch {
      setStatus("error");
      setNotice("We could not confirm sending. Your message is still here. Please try later or use the Airbnb links below.");
    } finally { pending.current = false; }
  }

  return (
    <form className="contact-form" onSubmit={submit} aria-busy={status === "sending"}>
      <label htmlFor="contact-name">Your name</label>
      <input id="contact-name" name="name" autoComplete="name" required minLength={2} maxLength={100} />
      <label htmlFor="contact-email">Email address</label>
      <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} />
      <label htmlFor="contact-message">Your message</label>
      <textarea id="contact-message" name="message" rows={7} required minLength={10} maxLength={5000} aria-describedby="contact-help" />
      <div className="contact-honeypot" aria-hidden="true"><label htmlFor="contact-website">Leave this empty</label><input id="contact-website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <p id="contact-help">Include your preferred dates, number of guests and any questions. We use your name, email and message to respond to your enquiry. Messages are processed through Cloudflare and Resend and delivered to our Gmail inbox.</p>
      <GlassButton material="tinted" size="lg" pull={false} className="village-glass-button village-glass-button--forest" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</GlassButton>
      <p role="status" aria-live="polite" className={`contact-status contact-status--${status}`}>{notice}</p>
      <noscript>Please enable JavaScript to send this form, or use the Airbnb links below.</noscript>
    </form>
  );
}
