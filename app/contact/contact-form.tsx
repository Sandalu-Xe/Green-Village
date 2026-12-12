"use client";

import { GlassActionButton } from "@/components/liquid-glass";
import { submitContact } from "./submit-contact.mjs";
import { useRef, useState, type FormEvent } from "react";

export function ContactForm() {
  const pending = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [notice, setNotice] = useState("");

  async function sendMessage() {
    const form = formRef.current;
    if (!form || !form.reportValidity()) {
      setStatus("error");
      setNotice("Please complete the required fields before sending.");
      throw new Error("Invalid form");
    }
    if (pending.current) throw new Error("A message is already sending");
    const fields = new FormData(form);
    pending.current = true;
    setStatus("sending");
    setNotice("Sending your message…");
    try {
      const message = await submitContact(Object.fromEntries(fields));
      setNotice(message);
      setStatus("success");
      form.reset();
    } catch (error) {
      setStatus("error");
      setNotice(error instanceof Error ? error.message : "Unable to confirm sending. Please try later.");
      throw error;
    } finally { pending.current = false; }
  }

  function preventNavigation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <form ref={formRef} className="contact-form" onSubmit={preventNavigation} aria-busy={status === "sending"}>
      <label htmlFor="contact-name">Your name</label>
      <input id="contact-name" name="name" autoComplete="name" disabled={status === "sending"} required minLength={2} maxLength={100} />
      <label htmlFor="contact-email">Email address</label>
      <input id="contact-email" name="email" type="email" autoComplete="email" disabled={status === "sending"} required maxLength={254} />
      <label htmlFor="contact-message">Your message</label>
      <textarea id="contact-message" name="message" rows={7} disabled={status === "sending"} required minLength={10} maxLength={5000} aria-describedby="contact-help" />
      <div className="contact-honeypot" aria-hidden="true"><label htmlFor="contact-website">Leave this empty</label><input id="contact-website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <p id="contact-help">Include your preferred dates, number of guests and any questions. We use your name, email and message to respond to your enquiry. Messages are processed through Cloudflare and Resend and delivered to our Gmail inbox.</p>
      <GlassActionButton material="tinted" size="lg" className="village-glass-button village-glass-button--forest" type="submit" onAction={sendMessage} pendingLabel="Sending…" successLabel="Submitted" errorLabel="Try again" resetAfter={5000}>Send message</GlassActionButton>
      <p role="status" aria-live="polite" className={`contact-status contact-status--${status}`}>{notice}</p>
      <noscript>Please enable JavaScript to send this form, or use the Airbnb links below.</noscript>
    </form>
  );
}
