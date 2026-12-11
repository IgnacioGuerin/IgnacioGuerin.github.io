"use client";

import { useState } from "react";
import type { Dict } from "@/content/types";
import { LINKEDIN } from "@/lib/site";
import { getEmail, getPhone } from "@/lib/contact";

const Icon = {
  wa: (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4a.5.5 0 0 0 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  ),
  in: (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden fill="currentColor">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-1 1.84-2.06 3.8-2.06 4.05 0 4.8 2.66 4.8 6.13V21h-4v-5c0-1.2 0-2.74-1.67-2.74s-1.930 1.3-1.93 2.65V21h-4V9.75Z" />
    </svg>
  ),
};

/**
 * Botones de contacto. El email y el número se arman recién al hacer clic,
 * así no quedan en texto plano en el HTML para los scrapers de spam.
 */
export function ContactLinks({ d }: { d: Dict["contact"] }) {
  const [emailShown, setEmailShown] = useState<string | null>(null);

  const openWhatsApp = () => {
    const url = `https://wa.me/${getPhone()}?text=${encodeURIComponent(d.waMessage)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };
  const openEmail = () => {
    const email = getEmail();
    setEmailShown(email);
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(d.emailSubject)}`;
  };

  const base =
    "group flex w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left text-lg font-semibold transition-[transform,background-color,color,border-color] duration-300 hover:-translate-y-0.5 sm:text-xl";
  const tone = "border-cream/20 bg-cream/[0.04] text-cream hover:bg-cream/10 hover:border-cream/40";

  return (
    <div className="flex flex-col gap-3">
      <button type="button" onClick={openWhatsApp} className={`${base} border-transparent bg-[linear-gradient(135deg,#95f9e3,#69ebd0_45%,#49d49d)] text-[#10201a] shadow-[0_12px_32px_-12px_rgba(73,212,157,0.7)] hover:brightness-105`}>
        <span className="flex items-center gap-3">
          {Icon.wa}
          {d.whatsapp}
        </span>
        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </button>
      <button type="button" onClick={openEmail} className={`${base} ${tone}`}>
        <span className="flex min-w-0 items-center gap-3">
          {Icon.mail}
          <span className="truncate">{emailShown ?? d.email}</span>
        </span>
        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </button>
      <a href={LINKEDIN} target="_blank" rel="noopener noreferrer me" className={`${base} ${tone}`}>
        <span className="flex items-center gap-3">
          {Icon.in}
          {d.linkedin}
        </span>
        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
          ↗
        </span>
      </a>
      <noscript>
        <p className="text-sm text-cream/80">{d.noscript}</p>
      </noscript>
    </div>
  );
}
