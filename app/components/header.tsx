"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronDown, Close, Menu } from "./icons";
import { LogoMark } from "./logo";
import { getLenis } from "./motion";
import { nav } from "./site-data";

/** Which top-level nav item owns each page section (for the active indicator). */
const sectionOwner: Record<string, string> = {
  home: "Home",
  highlights: "Home",
  about: "About Us",
  "why-us": "About Us",
  leadership: "About Us",
  "ceo-message": "About Us",
  operations: "Operations",
  capabilities: "Operations",
  commitment: "Operations",
  products: "Products",
  process: "Our Process",
  contact: "Contact Us",
};

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");
  const progressRef = useRef<HTMLDivElement>(null);

  // Shadow, reading-progress bar, and the active nav item (the last section
  // whose top has passed 40% of the viewport; the last one once at the bottom).
  useEffect(() => {
    const sections = Object.keys(sectionOwner)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      }
      const atBottom = max > 0 && y >= max - 4;
      const line = atBottom ? Infinity : window.innerHeight * 0.4;
      let current: HTMLElement | undefined;
      let bestTop = -Infinity;
      for (const s of sections) {
        const top = s.getBoundingClientRect().top;
        if (top <= line && top > bestTop) {
          bestTop = top;
          current = s;
        }
      }
      setActive(current ? sectionOwner[current.id] : "Home");
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Close the menu and release the scroll lock synchronously, so Lenis's own
  // anchor-click handler (which runs after React's) can scroll to the target.
  const closeMenu = () => {
    getLenis()?.start();
    document.body.style.overflow = "";
    setOpen(false);
  };

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    const lenis = getLenis();
    if (open) lenis?.stop();
    else lenis?.start();
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      {/* Background lives on its own layer: a backdrop-filter on <header> itself
          would become the containing block for the fixed mobile menu. */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 transition-[background-color,box-shadow] duration-500 ${
          scrolled
            ? "bg-white/90 shadow-[0_8px_30px_-14px_rgba(30,35,80,0.3)] backdrop-blur-md"
            : "bg-white"
        }`}
      />
      <div className="wrap flex h-[70px] items-center justify-between">
        <a href="#home" className="group flex items-center gap-3" aria-label="SM Processing Mills home">
          <span className="transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-105">
            <LogoMark />
          </span>
          <span className="font-display text-[15px] font-extrabold tracking-[-0.01em] text-ink">
            SM PROCESSING MILLS
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {nav.map((item) => {
            const isActive = active === item.label;
            const linkCls = `relative flex items-center gap-1 rounded-md px-3 py-2 text-[14px] transition-colors hover:text-ink ${
              isActive ? "text-ink font-semibold" : "text-ink/75"
            }`;
            const underline = (
              <span
                aria-hidden="true"
                className={`absolute inset-x-3 -bottom-0.5 h-[2px] origin-left rounded-full bg-navy transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                  isActive ? "scale-x-100" : "scale-x-0"
                }`}
              />
            );
            return item.children ? (
              <div key={item.label} className="group relative">
                <a href={item.href} className={linkCls}>
                  {item.label}
                  <ChevronDown
                    size={15}
                    className="transition-transform duration-300 group-hover:rotate-180"
                  />
                  {underline}
                </a>
                <div className="invisible absolute left-0 top-full translate-y-2 pt-2 opacity-0 transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <ul className="min-w-[210px] rounded-lg border border-line bg-white p-2 shadow-[0_18px_40px_-18px_rgba(30,35,80,0.35)]">
                    {item.children.map((c) => (
                      <li key={c.label}>
                        <a
                          href={c.href}
                          className="block rounded-md px-3 py-2 text-[14px] text-ink/80 transition-all duration-200 hover:translate-x-1 hover:bg-mist hover:text-ink"
                        >
                          {c.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <a key={item.label} href={item.href} className={linkCls}>
                {item.label}
                {underline}
              </a>
            );
          })}
          <a
            href="#contact"
            className="btn ml-3 rounded-md bg-navy px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-navy-deep hover:shadow-[0_12px_24px_-12px_rgba(38,43,94,0.8)]"
          >
            Get a Quote
          </a>
        </nav>

        <button
          type="button"
          className="relative grid size-10 place-items-center rounded-md text-ink lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`absolute transition-all duration-300 ${
              open ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
            }`}
          >
            <Menu size={24} />
          </span>
          <span
            className={`absolute transition-all duration-300 ${
              open ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"
            }`}
          >
            <Close size={24} />
          </span>
        </button>
      </div>

      {/* Reading progress */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-navy to-[#6ea8ff]"
      />

      {/* Mobile menu */}
      <div
        data-lenis-prevent
        className={`fixed inset-x-0 bottom-0 top-[70px] overflow-y-auto border-t border-line bg-white transition-[opacity,visibility,transform] duration-400 ease-[cubic-bezier(.22,1,.36,1)] lg:hidden ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0"
        }`}
      >
        <nav className="wrap flex flex-col py-4" aria-label="Mobile">
          {nav.map((item, i) => (
            <div
              key={item.label}
              style={{ "--i": i } as CSSProperties}
              className={`border-b border-line/70 py-1 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] [transition-delay:calc(var(--i)*45ms+80ms)] ${
                open ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
              }`}
            >
              <a
                href={item.href}
                onClick={closeMenu}
                className={`block py-3 font-display text-[16px] font-semibold ${
                  active === item.label ? "text-navy" : "text-ink"
                }`}
              >
                {item.label}
              </a>
              {item.children && (
                <div className="mb-2 grid grid-cols-2 gap-1 pl-3">
                  {item.children.map((c) => (
                    <a
                      key={c.label}
                      href={c.href}
                      onClick={closeMenu}
                      className="py-1.5 text-[14px] text-muted"
                    >
                      {c.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a
            href="#contact"
            onClick={closeMenu}
            className="mt-5 rounded-md bg-navy px-5 py-3 text-center font-semibold text-white"
          >
            Get a Quote
          </a>
        </nav>
      </div>
    </header>
  );
}
