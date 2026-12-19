import type { Metadata } from 'next';
import ContactForm from "@/components/ContactForm";

const isContactFormConfigured = Boolean(
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY &&
    process.env.NEXT_PUBLIC_CONTACT_API_URL,
);

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Warner & Woods with questions about The Humanity Blueprint books and universe.',
  alternates: {
    canonical: '/contact/',
  },
  robots: {
    index: isContactFormConfigured,
    follow: true,
  },
};

export default function Contact() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0B1020] px-6 py-20 sm:px-10 md:py-28 lg:px-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(95,225,255,0.12),transparent_55%)]"
      />
      <div className="relative mx-auto max-w-6xl">
        <div className="mb-12 max-w-2xl">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[#5FE1FF]">
            Contact
          </p>
          <h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
            Get in touch
          </h1>
          <p className="mt-5 text-base leading-7 text-slate-300">
            Have a question about the books or the universe? Send John a message.
            Submissions are screened for automated spam before delivery.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <div>
            <h2 className="text-xl font-semibold text-white">Send a message</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Include an email address where John and Bill can reply. Your message is sent
              securely after human verification.
            </p>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
