"use client";

import { useState, type FormEvent } from "react";
import { contact } from "@/data/profile";

type Status = "idle" | "sending" | "sent" | "failed";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form className="site-form" onSubmit={submit}>
      <label className="eu-field">
        <span className="eu-field-label">Name</span>
        <input className="eu-input" name="name" autoComplete="name" required maxLength={120} />
      </label>
      <label className="eu-field">
        <span className="eu-field-label">Email</span>
        <input className="eu-input" name="email" type="email" autoComplete="email" required maxLength={200} />
      </label>
      <label className="eu-field">
        <span className="eu-field-label">Message</span>
        <textarea className="eu-textarea" name="message" rows={5} required maxLength={4000} />
      </label>
      <button className="eu-btn site-btn" data-variant="primary" disabled={status === "sending"}>
        {status === "sending" ? "Sending message" : "Send message"}
      </button>
      <div aria-live="polite">
        {status === "sent" && (
          <div className="eu-toast" data-variant="mint">
            <span className="eu-toast-jp" aria-hidden>受信</span>
            <span className="eu-toast-msg">Message sent. I will answer by email.</span>
          </div>
        )}
        {status === "failed" && (
          <div className="eu-toast" data-variant="emergency">
            <span className="eu-toast-jp" aria-hidden>送信失敗</span>
            <span className="eu-toast-msg">
              The message was not sent. Write to me at <a href={`mailto:${contact.email}`}>{contact.email}</a>.
            </span>
          </div>
        )}
      </div>
    </form>
  );
}
