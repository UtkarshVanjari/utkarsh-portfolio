"use client";

import { FormEvent, useState } from "react";

const contactLinks = [
  {
    label: "GitHub",
    value: "UtkarshVanjari",
    href: "https://github.com/UtkarshVanjari",
    icon: "GH",
    external: true,
  },
  {
    label: "LinkedIn",
    value: "utkarshvanjari",
    href: "https://www.linkedin.com/in/utkarshvanjari/",
    icon: "in",
    external: true,
  },
  {
    label: "TryHackMe",
    value: "vanjariutkarsh19",
    href: "https://tryhackme.com/p/vanjariutkarsh19",
    icon: "TH",
    external: true,
  },
  {
    label: "Hack The Box",
    value: "Utkarsh Vanjari",
    href: "https://profile.hackthebox.com/profile/01a00a22-46d0-7140-bce8-c3f711094711",
    icon: "HTB",
    external: true,
  },
  {
    label: "Email",
    value: "vanjariutkarsh26work@gmail.com",
    href: "mailto:vanjariutkarsh26work@gmail.com",
    icon: "@",
    external: false,
  },
  {
    label: "Phone",
    value: "+91 81778 75369",
    href: "tel:+918177875369",
    icon: "☎",
    external: false,
  },
];

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSending(true);
    setSent(false);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const finalSubject =
      subject || `Portfolio Contact from ${name || "Visitor"}`;

    const body = [
      `Hello Utkarsh,`,
      ``,
      `I visited your portfolio and wanted to get in touch.`,
      ``,
      `Name: ${name}`,
      `Email: ${email}`,
      ``,
      `Message:`,
      message,
      ``,
      `--------------------------------`,
      `Sent from Utkarsh Vanjari Portfolio`,
    ].join("\n");

    const mailto = `mailto:vanjariutkarsh26work@gmail.com?subject=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(body)}`;

    setTimeout(() => {
      window.location.href = mailto;

      setSending(false);
      setSent(true);

      form.reset();
    }, 500);
  };

  return (
    <>
      <section
        id="contact"
        className="relative z-10 mx-auto max-w-7xl px-6 py-32 lg:px-10"
      >
        {/* =========================
            HEADING
        ========================== */}

        <div className="mb-16 max-w-4xl">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-cyan-400">
            Let&apos;s Connect
          </p>

          <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
            Let&apos;s build something
            <br />
            <span className="text-zinc-500">secure together.</span>
          </h2>

          <p className="mt-7 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
            Have an opportunity, project, or cybersecurity challenge in mind?
            I&apos;m always open to meaningful conversations, collaborations and
            new opportunities.
          </p>
        </div>

        {/* =========================
            MAIN CONTACT CARD
        ========================== */}

        <div className="overflow-hidden rounded-[2rem] border border-white/[0.08] bg-white/[0.025]">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">

            {/* =========================
                LEFT — PROFESSIONAL PROFILES
            ========================== */}

            <div className="p-7 sm:p-10 lg:p-12">
              <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-600">
                Professional Profiles
              </p>

              <h3 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
                Find me online.
              </h3>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {contactLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={
                      link.external ? "noopener noreferrer" : undefined
                    }
                    className="group flex min-w-0 items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-400/25 hover:bg-cyan-400/[0.04]"
                  >
                    {/* Icon */}

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-[10px] font-semibold text-cyan-300">
                      {link.icon}
                    </div>

                    {/* Text */}

                    <div className="min-w-0 flex-1">
                      <p className="text-[9px] uppercase tracking-[0.18em] text-zinc-600">
                        {link.label}
                      </p>

                      <p className="mt-1 truncate text-xs text-zinc-300 transition group-hover:text-cyan-300">
                        {link.value}
                      </p>
                    </div>

                    {/* Arrow */}

                    <span className="shrink-0 text-zinc-600 transition group-hover:translate-x-1 group-hover:text-cyan-400">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* =========================
                RIGHT — CONTACT PANEL
            ========================== */}

            <div className="border-t border-white/[0.08] bg-black/20 p-7 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">

              {/* =========================
                  AVAILABILITY
              ========================== */}

              <div className="rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.04] p-6">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />

                    <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400" />
                  </span>

                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-300">
                    Available
                  </p>
                </div>

                <h3 className="mt-4 text-xl font-semibold text-white">
                  Open to opportunities
                </h3>

                <p className="mt-3 text-sm leading-6 text-zinc-500">
                  Cybersecurity • SOC • Cloud Security
                </p>
              </div>

              {/* =========================
                  LOCATION
              ========================== */}

              <div className="mt-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-600">
                  Location
                </p>

                <p className="mt-3 text-base font-medium text-white">
                  Mumbai, Maharashtra, India
                </p>

                <p className="mt-2 text-sm leading-6 text-zinc-500">
                  Open to professional opportunities and collaborations.
                </p>
              </div>

              {/* =========================
                  QUICK EMAIL FORM
              ========================== */}

              <div className="mt-4 rounded-2xl border border-cyan-400/15 bg-cyan-400/[0.025] p-6">

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-cyan-400/70">
                      Direct Contact
                    </p>

                    <h3 className="mt-2 text-lg font-semibold text-white">
                      Send me a message
                    </h3>
                  </div>

                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/[0.05] text-cyan-300">
                    @
                  </div>
                </div>

                <p className="mt-3 text-xs leading-5 text-zinc-600">
                  Send a quick message directly to my email.
                </p>

                <form
                  onSubmit={handleSubmit}
                  className="mt-5 space-y-3"
                >

                  {/* NAME */}

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-[9px] uppercase tracking-[0.18em] text-zinc-600"
                    >
                      Your Name
                    </label>

                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-white/[0.08] bg-black/30 px-4 py-3 text-xs text-white outline-none placeholder:text-zinc-700 transition focus:border-cyan-400/35 focus:bg-cyan-400/[0.025]"
                    />
                  </div>

                  {/* EMAIL */}

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-[9px] uppercase tracking-[0.18em] text-zinc-600"
                    >
                      Your Email
                    </label>

                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/[0.08] bg-black/30 px-4 py-3 text-xs text-white outline-none placeholder:text-zinc-700 transition focus:border-cyan-400/35 focus:bg-cyan-400/[0.025]"
                    />
                  </div>

                  {/* SUBJECT */}

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-2 block text-[9px] uppercase tracking-[0.18em] text-zinc-600"
                    >
                      Subject
                    </label>

                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      placeholder="Opportunity / Collaboration / Project"
                      className="w-full rounded-xl border border-white/[0.08] bg-black/30 px-4 py-3 text-xs text-white outline-none placeholder:text-zinc-700 transition focus:border-cyan-400/35 focus:bg-cyan-400/[0.025]"
                    />
                  </div>

                  {/* MESSAGE */}

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-[9px] uppercase tracking-[0.18em] text-zinc-600"
                    >
                      Message
                    </label>

                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={4}
                      placeholder="Write your message..."
                      className="w-full resize-none rounded-xl border border-white/[0.08] bg-black/30 px-4 py-3 text-xs leading-5 text-white outline-none placeholder:text-zinc-700 transition focus:border-cyan-400/35 focus:bg-cyan-400/[0.025]"
                    />
                  </div>

                  {/* SEND BUTTON */}

                  <button
                    type="submit"
                    disabled={sending}
                    className="group relative flex w-full items-center justify-between overflow-hidden rounded-xl border border-cyan-400/20 bg-cyan-400/[0.07] px-5 py-3.5 text-xs font-semibold text-cyan-100 transition duration-300 hover:border-cyan-300/35 hover:bg-cyan-400/[0.12] disabled:cursor-wait disabled:opacity-60"
                  >
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                    <span className="relative flex items-center gap-2">
                      {sending ? (
                        <>
                          <span className="h-3 w-3 animate-spin rounded-full border border-cyan-300/30 border-t-cyan-300" />
                          Opening mail...
                        </>
                      ) : sent ? (
                        <>
                          <span className="text-emerald-300">
                            ✓
                          </span>
                          Message Ready
                        </>
                      ) : (
                        <>
                          Send Message
                        </>
                      )}
                    </span>

                    <span className="relative text-base transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </button>

                </form>
              </div>

              {/* =========================
                  EMAIL CTA
              ========================== */}

              <a
                href="mailto:vanjariutkarsh26work@gmail.com"
                className="group mt-4 flex items-center justify-between rounded-2xl bg-white px-6 py-4 text-sm font-semibold text-black transition hover:bg-cyan-100"
              >
                <span>Send me an email</span>

                <span className="text-lg transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>

            </div>
          </div>

          {/* =========================
              FOOTER
          ========================== */}

          <div className="flex flex-col gap-3 border-t border-white/[0.07] px-7 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-10">

            <p className="text-xs text-zinc-600">
              Cyber Security • Cloud • DevSecOps
            </p>

            <p className="text-xs text-zinc-600">
              © {new Date().getFullYear()} Utkarsh Vanjari
            </p>

          </div>
        </div>
      </section>
    </>
  );
}