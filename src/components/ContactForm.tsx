"use client";

import Script from "next/script";
import { type FormEvent, useEffect, useRef, useState } from "react";

interface TurnstileOptions {
  action: string;
  callback: (token: string) => void;
  "error-callback": () => void;
  "expired-callback": () => void;
  sitekey: string;
  theme: "dark";
}

interface TurnstileApi {
  render: (container: HTMLElement, options: TurnstileOptions) => string;
  remove: (widgetId: string) => void;
  reset: (widgetId: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const contactApiUrl = process.env.NEXT_PUBLIC_CONTACT_API_URL;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const widgetContainerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const [scriptReady, setScriptReady] = useState(false);
  const [token, setToken] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "error" | "success";
    message: string;
  } | null>(null);
  const isConfigured = Boolean(siteKey && contactApiUrl);

  useEffect(() => {
    if (!siteKey || !scriptReady || !widgetContainerRef.current || !window.turnstile) {
      return;
    }

    widgetIdRef.current = window.turnstile.render(widgetContainerRef.current, {
      sitekey: siteKey,
      action: "contact",
      theme: "dark",
      callback: (verifiedToken) => {
        setToken(verifiedToken);
        setFeedback(null);
      },
      "error-callback": () => {
        setToken("");
        setFeedback({
          type: "error",
          message: "Human verification failed. Please try again.",
        });
      },
      "expired-callback": () => {
        setToken("");
        setFeedback({
          type: "error",
          message: "Your verification expired. Please complete it again.",
        });
      },
    });

    return () => {
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [scriptReady]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isConfigured || !contactApiUrl) {
      setFeedback({
        type: "error",
        message: "The contact form is not configured yet. Please try again later.",
      });
      return;
    }

    if (!token) {
      setFeedback({
        type: "error",
        message: "Complete the human verification before sending your message.",
      });
      return;
    }

    const formData = new FormData(event.currentTarget);
    setIsSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch(contactApiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(formData.get("name") ?? ""),
          email: String(formData.get("email") ?? ""),
          message: String(formData.get("message") ?? ""),
          website: String(formData.get("website") ?? ""),
          turnstileToken: token,
        }),
      });
      const result: unknown = await response.json().catch(() => null);

      if (!response.ok || !isRecord(result) || result.success !== true) {
        setFeedback({
          type: "error",
          message:
            isRecord(result) && typeof result.error === "string"
              ? result.error
              : "Your message could not be sent. Please try again later.",
        });
        return;
      }

      formRef.current?.reset();
      setFeedback({
        type: "success",
        message: "Your message has been sent. Thank you for getting in touch.",
      });
    } catch {
      setFeedback({
        type: "error",
        message: "Your message could not be sent. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
      setToken("");
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.reset(widgetIdRef.current);
      }
    }
  }

  return (
    <>
      {siteKey && (
        <Script
          id="cloudflare-turnstile"
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onReady={() => setScriptReady(true)}
          onError={() =>
            setFeedback({
              type: "error",
              message: "Human verification could not load. Please try again later.",
            })
          }
        />
      )}

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-white/10 bg-black/40 p-6 sm:p-8"
      >
        <div>
          <label htmlFor="contact-name" className="mb-2 block text-sm text-gray-200">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={100}
            required
            className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-[#5FE1FF]"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-2 block text-sm text-gray-200">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-[#5FE1FF]"
          />
        </div>

        <div>
          <label htmlFor="contact-message" className="mb-2 block text-sm text-gray-200">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            maxLength={5_000}
            required
            className="w-full resize-y rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-[#5FE1FF]"
          />
        </div>

        <div
          aria-hidden="true"
          className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
        >
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {siteKey && (
          <div
            ref={widgetContainerRef}
            aria-label="Human verification"
            className="min-h-[65px]"
          />
        )}

        {!isConfigured && (
          <p role="status" className="text-sm text-amber-200">
            The contact form is not configured yet. Please try again later.
          </p>
        )}

        {feedback && (
          <p
            role={feedback.type === "error" ? "alert" : "status"}
            className={
              feedback.type === "error"
                ? "text-sm text-rose-300"
                : "text-sm text-emerald-300"
            }
          >
            {feedback.message}
          </p>
        )}

        <button
          type="submit"
          disabled={!isConfigured || !token || isSubmitting}
          className="rounded-full bg-[#5FE1FF] px-6 py-3 text-sm font-semibold text-[#07111B] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? "Sending..." : "Send message"}
        </button>
      </form>
    </>
  );
}
