"use client";

import { useId, useState } from "react";
import { subscribeConsent } from "@/data/pages";

type Status = "idle" | "sending" | "success" | "error";

export function SubscribeForm({
  source,
  product,
  buttonLabel = "Request early access",
  tone = "light",
}: {
  source: string;
  product?: string;
  buttonLabel?: string;
  tone?: "light" | "dark";
}) {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.get("email"),
          consent: form.get("consent") === "on",
          website: form.get("website"),
          source,
          product,
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; message?: string } | null;
      if (res.ok && data?.ok === true) {
        setStatus("success");
        setMessage(data.message || "Thank you. You're on the list.");
      } else {
        setStatus("error");
        setMessage(data?.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className={`w-full max-w-xl ${tone === "dark" ? "on-dark text-white" : ""}`} noValidate={false}>
      <label htmlFor={`${id}-email`} className="block text-sm font-semibold">
        Email address
      </label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="field"
        />
        <button type="submit" className="btn btn-solid whitespace-nowrap" disabled={status === "sending"}>
          {status === "sending" ? "Sending" : buttonLabel}
        </button>
      </div>
      {/* Honeypot: hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="mt-3 flex items-start gap-3">
        <input id={`${id}-consent`} name="consent" type="checkbox" required className="mt-1.5 h-4 w-4 accent-green" />
        {/* TODO_REAL_DATA: consent wording needs legal review. */}
        <label htmlFor={`${id}-consent`} className="text-sm">
          {subscribeConsent}
        </label>
      </div>
      <p role="status" aria-live="polite" className="mt-3 min-h-6 text-sm font-semibold">
        {message}
      </p>
    </form>
  );
}
