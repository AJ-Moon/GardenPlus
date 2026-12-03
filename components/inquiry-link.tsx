"use client";

import { useId, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Phone, X } from "lucide-react";
import { trackLead } from "@/lib/analytics";
import { categoryForPath, inquiryCategories, inquiryUrl, type InquiryCategory } from "@/lib/inquiry";
import { siteConfig } from "@/lib/site-content";

const categories = Object.entries(inquiryCategories);

export function InquiryLink({ children, className }: { children: ReactNode; className: string }) {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const selection = useRef<HTMLSelectElement>(null);
  const link = useRef<HTMLAnchorElement>(null);
  const dialogId = useId();
  const titleId = useId();
  const inputId = useId();
  const guidanceId = useId();
  const baseCategory = categoryForPath(pathname);
  const [category, setCategory] = useState<InquiryCategory>(baseCategory);

  if (pathname === "/shop") return null;

  function openInquiry(event: MouseEvent<HTMLAnchorElement>) {
    const panel = dialog.current;
    if (!panel?.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const preset = categoryForPath(pathname, window.location.hash);
    setCategory(preset);
    panel.showModal();
    selection.current?.focus();
    trackLead("inquiry_panel_open", { category: preset, entry_point: "floating" });
  }

  return (
    <>
      <a
        ref={link}
        href={inquiryUrl(baseCategory)}
        aria-label="Chat with GardenPlus on WhatsApp"
        aria-haspopup="dialog"
        aria-controls={dialogId}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        data-inquiry-category={baseCategory}
        data-inquiry-entry="floating"
        onClick={openInquiry}
      >
        {children}
      </a>
      <dialog
        id={dialogId}
        ref={dialog}
        className="gp-modal gp-inquiry fixed inset-0 m-auto w-[calc(100%_-_2rem)] max-w-md max-h-[calc(100dvh_-_2rem)] overflow-y-auto border border-border bg-[#f8f5ec] text-foreground shadow-2xl"
        aria-labelledby={titleId}
        onClose={() => link.current?.focus()}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="gp-atmosphere gp-inquiry-heading relative flex items-start justify-between gap-4 overflow-hidden px-6 py-6 sm:px-8">
          <div className="relative">
            <p className="mb-2 text-xs font-semibold tracking-wide text-[var(--gp-sage)]">GardenPlus on WhatsApp</p>
            <h2 id={titleId} className="font-serif text-[2.25rem] font-semibold leading-none">How can we help?</h2>
          </div>
          <button
            type="button"
            className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/50 bg-[#213c2c] text-[#fcf3df] hover:bg-[#314d3b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fcf3df]"
            aria-label="Close inquiry"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="px-6 pt-5 pb-4 sm:px-8 sm:pb-5">
          <label htmlFor={inputId} className="mb-2 block text-sm font-semibold">Inquiry category</label>
          <select
            id={inputId}
            ref={selection}
            value={category}
            onChange={(event) => setCategory(event.currentTarget.value as InquiryCategory)}
            aria-describedby={guidanceId}
            className="min-h-12 w-full rounded-sm border border-primary/55 bg-card px-3 py-2 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {categories.map(([value, item]) => <option key={value} value={value}>{item.label}</option>)}
          </select>

          <div id={guidanceId} aria-live="polite" className="my-4 border-y border-[#c5d0b9] bg-[#e9eee2] px-3.5 py-3 text-sm leading-6">
            <p className="mb-1 font-semibold text-primary">What to share</p>
            <p>{inquiryCategories[category].guidance}</p>
          </div>
          <a
            href={inquiryUrl(category)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 items-center justify-center gap-2 rounded-sm bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            data-inquiry-category={category}
            data-inquiry-entry="floating"
          >
            Continue to WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <p className="mt-3 text-sm leading-5 text-muted-foreground">Review your draft and tap Send in WhatsApp.</p>
          <a href={`tel:${siteConfig.phoneHref}`} className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            <Phone size={15} aria-hidden="true" /> Call {siteConfig.phone}
          </a>
        </div>
      </dialog>
    </>
  );
}
