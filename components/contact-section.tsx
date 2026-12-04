"use client";

import { trackLead } from "@/lib/analytics";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, AlertCircle } from "lucide-react";
import {
  siteConfig,
  fullAddress,
  fullOfficeAddress,
  mapEmbedUrl,
  mapLinkUrl,
  mustafaAbadMapLinkUrl,
  whatsappUrl,
} from "@/lib/site-content";
import { landscapeServices } from "@/lib/services";

const contactInfo = [
  {
    icon: MapPin,
    title: "Office Address",
    details: [siteConfig.officeAddress.line1, siteConfig.officeAddress.line2],
  },
  {
    icon: MapPin,
    title: "Mustafa Abad Address",
    details: [siteConfig.address.line1, siteConfig.address.line2],
  },
  { icon: Phone, title: "Call Us", details: [siteConfig.phone] },
  { icon: Mail, title: "Email Us", details: [siteConfig.email] },
  { icon: Clock, title: "Business Hours", details: [...siteConfig.hours] },
];

const projectTypes = landscapeServices.map((service) => service.title);

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  projectType: "",
  message: "",
  company: "", // honeypot
};

type Status = "idle" | "sending" | "sent" | "error" | "fallback" | "whatsapp";

const inputClass =
  "w-full px-4 py-3 bg-card border border-border text-foreground placeholder:text-muted-foreground transition-colors focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary/20";

export function ContactSection({ emailEnabled }: { emailEnabled: boolean }) {
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const submitting = useRef(false);
  const requestId = useRef<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    requestId.current = null;
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting.current || formData.company) return;
    if (!emailEnabled) {
      trackLead("quote_form_submit", { method: "whatsapp" });
      const url = createWhatsAppDraft("contact-form");
      window.open(url, "_blank", "noopener,noreferrer");
      setStatus("whatsapp");
      return;
    }

    submitting.current = true;
    requestId.current ??= globalThis.crypto?.randomUUID?.() ?? null;
    setStatus("sending");
    setErrorMessage("");
    trackLead("quote_form_submit", { method: "quote_form" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(requestId.current ? { "Idempotency-Key": requestId.current } : {}),
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        trackLead("generate_lead", { method: "quote_form" });
        requestId.current = null;
        setStatus("sent");
        setFormData(emptyForm);
        return;
      }

      const data = await response.json().catch(() => ({}));

      // Email isn't configured (or the provider is down) — offer WhatsApp
      // rather than pretending the message went through.
      if (response.status === 503 || response.status === 502) {
        trackLead("quote_whatsapp_fallback");
        setStatus("fallback");
        return;
      }

      setStatus("error");
      setErrorMessage(data.message ?? "Please check the form and try again.");
    } catch {
      trackLead("quote_whatsapp_fallback");
      setStatus("fallback");
    } finally {
      submitting.current = false;
    }
  };

  function createWhatsAppDraft(entryPoint: "contact-form" | "contact-fallback") {
    const message = [
      "Hi GardenPlus, I'd like a quote.",
      "",
      `Name: ${formData.name || "—"}`,
      `Email: ${formData.email || "—"}`,
      formData.phone ? `Phone: ${formData.phone}` : null,
      formData.projectType ? `Project: ${formData.projectType}` : null,
      "",
      formData.message,
      "",
      `Source: GardenPlus website / ${entryPoint === "contact-fallback" ? "Contact form fallback" : "Contact form"}`,
    ].filter((line) => line !== null).join("\n");

    // Keep the personal draft out of the DOM and analytics.
    trackLead("click_whatsapp", { entry_point: entryPoint });
    return whatsappUrl(message);
  }

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Form */}
          <motion.div
            data-gp-motion
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Send a Message
            </p>
            <h2 className="mb-8 font-serif text-4xl md:text-5xl font-light leading-tight text-foreground">
              Request a<span className="block italic">Free Quote</span>
            </h2>

            {status === "sent" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="border border-primary/20 bg-primary/10 p-8 text-center"
                role="status"
              >
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
                  <Send className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mb-3 font-serif text-2xl text-foreground">
                  Thank You!
                </h3>
                <p className="text-muted-foreground">
                  Your request was accepted. We&apos;ll get back to you with
                  a free quote within 24 hours.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-6 font-medium text-primary hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : status === "fallback" || status === "whatsapp" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="border border-border bg-secondary p-8"
                role="status"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-accent/20">
                  {status === "fallback" ? (
                    <AlertCircle className="h-6 w-6 text-foreground" aria-hidden="true" />
                  ) : (
                    <Send className="h-6 w-6 text-foreground" aria-hidden="true" />
                  )}
                </div>
                <h3 className="mb-3 font-serif text-2xl text-foreground">
                  Finish in WhatsApp
                </h3>
                <p className="mb-6 leading-relaxed text-muted-foreground">
                  {status === "fallback" ? "Email is unavailable right now. " : ""}
                  Review your details and press <strong>Send</strong> in WhatsApp to submit your enquiry.
                  You can open the draft below or call us directly.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => window.location.assign(createWhatsAppDraft(status === "fallback" ? "contact-fallback" : "contact-form"))}
                    className="inline-flex items-center justify-center bg-[#25D366] px-6 py-3 font-medium text-[#123322] transition-opacity hover:opacity-90"
                  >
                    Open WhatsApp draft
                  </button>
                  <a
                    href={`tel:${siteConfig.phoneHref}`}
                    className="inline-flex items-center justify-center border border-border px-6 py-3 font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    Call {siteConfig.phone}
                  </a>
                </div>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-6 text-sm font-medium text-primary hover:underline"
                >
                  Back to the form
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} method="post" className="space-y-6" data-gp-js noValidate={emailEnabled}>
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Full Name <span aria-hidden="true">*</span>
                      <span className="sr-only">(required)</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      minLength={2}
                      maxLength={100}
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Email Address <span aria-hidden="true">*</span>
                      <span className="sr-only">(required)</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      maxLength={200}
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      maxLength={40}
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder={siteConfig.phone}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="projectType"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Project Type
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="">Select a service</option>
                      {projectTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Your Message <span aria-hidden="true">*</span>
                    <span className="sr-only">(required)</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    minLength={10}
                    maxLength={5000}
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className={`${inputClass} resize-none`}
                    placeholder="Tell us about your project..."
                  />
                </div>

                {/* Honeypot — hidden from people, tempting to bots */}
                <div className="absolute left-[-9999px]" aria-hidden="true">
                  <label htmlFor="company">Company (leave blank)</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.company}
                    onChange={handleChange}
                  />
                </div>

                {status === "error" && (
                  <p
                    role="alert"
                    className="flex items-center gap-2 border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    {errorMessage}
                  </p>
                )}

                {!emailEnabled && (
                  <p id="whatsapp-submit-help" className="text-sm text-muted-foreground">
                    Review your draft and press <strong>Send</strong> in WhatsApp to submit your enquiry.
                  </p>
                )}
                <button
                  type="submit"
                  aria-describedby={emailEnabled ? undefined : "whatsapp-submit-help"}
                  disabled={status === "sending"}
                  className="flex w-full items-center justify-center gap-2 bg-primary px-8 py-4 font-medium tracking-wide text-primary-foreground transition-all hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 md:w-auto"
                >
                  {status === "sending" ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      {emailEnabled ? "Send Message" : "Continue to WhatsApp"}
                    </>
                  )}
                </button>
              </form>
            )}
            <noscript>
              <p>
                Request a quote by <a className="underline underline-offset-4" href={`tel:${siteConfig.phoneHref}`}>calling GardenPlus</a>{" "}
                or <a className="underline underline-offset-4" href={whatsappUrl("Hi GardenPlus, I'd like a quote.\n\nSource: GardenPlus website / Contact")}>opening a WhatsApp draft</a>.
              </p>
            </noscript>
          </motion.div>

          {/* Details & map */}
          <motion.div
            data-gp-motion
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {contactInfo.map((item) => (
                <div
                  key={item.title}
                  className="border border-border bg-secondary p-6"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="mb-2 font-medium text-foreground">
                    {item.title}
                  </h3>
                  <div className="space-y-1">
                    {item.details.map((detail) => (
                      <p key={detail} className="text-sm text-muted-foreground">
                        {item.title === "Call Us" ? (
                          <a
                            href={`tel:${siteConfig.phoneHref}`}
                            className="hover:text-primary"
                          >
                            {detail}
                          </a>
                        ) : item.title === "Email Us" ? (
                          <a
                            href={`mailto:${siteConfig.email}`}
                            className="break-all hover:text-primary"
                          >
                            {detail}
                          </a>
                        ) : (
                          detail
                        )}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="aspect-[4/3] overflow-hidden border border-border bg-secondary">
              <iframe
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Map showing the ${siteConfig.name} Gulberg office location`}
              />
            </div>

            <div className="flex flex-col items-start gap-3 sm:flex-row sm:gap-6">
              <a
                href={mapLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
              >
                <MapPin className="h-4 w-4" />
                Open Gulberg office map
                <span className="sr-only">: {fullOfficeAddress}</span>
              </a>
              <a
                href={mustafaAbadMapLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
              >
                <MapPin className="h-4 w-4" />
                Open Mustafa Abad map
                <span className="sr-only">: {fullAddress}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
