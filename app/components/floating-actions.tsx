"use client";

import { useEffect, useState } from "react";
import { ArrowUp, WhatsApp } from "./icons";
import { scrollToTop } from "./motion";
import { company } from "./site-data";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3 sm:bottom-6 sm:right-6">
      <button
        type="button"
        aria-label="Back to top"
        onClick={scrollToTop}
        className={`group grid size-10 place-items-center rounded-md border border-white/15 bg-navy text-white shadow-lg transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 hover:bg-navy-deep ${
          showTop ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-4 scale-75 opacity-0"
        }`}
      >
        <ArrowUp size={18} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
      </button>
      <a
        href={company.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group relative grid size-[52px] place-items-center rounded-full bg-whatsapp text-white shadow-[0_10px_24px_-8px_rgba(42,157,108,0.7)] transition-transform duration-300 hover:scale-110"
      >
        <span className="pulse absolute inset-0 rounded-full" aria-hidden="true" />
        <WhatsApp size={26} className="transition-transform duration-300 group-hover:rotate-[-10deg]" />
        <span className="pointer-events-none absolute right-full mr-3 translate-x-2 whitespace-nowrap rounded-md bg-ink px-3 py-1.5 text-[12.5px] font-semibold text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
}
