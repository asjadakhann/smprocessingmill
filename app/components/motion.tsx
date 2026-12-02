"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

let lenis: Lenis | null = null;

/** The active smooth-scroll instance, if any (null on reduced motion or before mount). */
export function getLenis() {
  return lenis;
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { duration: 1.4 });
  else window.scrollTo({ top: 0, behavior: "smooth" });
}

/**
 * Page-wide motion layer, rendered once:
 * - Lenis smooth (inertial) wheel scrolling, including anchor links
 * - reveal-on-scroll for elements marked `data-reveal`
 * - subtle parallax for elements marked `data-parallax="<speed>"`
 * - count-up numbers for elements marked `data-count="<target>"`
 */
export function Motion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // --- Smooth scrolling -------------------------------------------------
    lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      wheelMultiplier: 1,
      // Header clearance comes from `scroll-padding-top` in globals.css,
      // which Lenis already honours.
      anchors: { duration: 1.3 },
      stopInertiaOnNavigate: true,
    });

    // --- Reveal on scroll ------------------------------------------------
    // Anything whose top edge is on screen (or a little below it, or anywhere
    // above it) is revealed. Checked on every scroll frame rather than with an
    // IntersectionObserver, so content is already showing when you land on a
    // section — via an anchor jump, a #hash URL or a restored scroll position —
    // and nothing waits until it reaches the middle of the screen.
    let pending = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    let revealFrame = 0;
    const sweep = () => {
      revealFrame = 0;
      if (!pending.length) return;
      const trigger = window.innerHeight * 1.08;
      pending = pending.filter((el) => {
        if (el.getBoundingClientRect().top < trigger) {
          el.classList.add("is-visible");
          return false;
        }
        return true;
      });
    };
    const onRevealScroll = () => {
      if (!revealFrame) revealFrame = requestAnimationFrame(sweep);
    };
    sweep();
    window.addEventListener("scroll", onRevealScroll, { passive: true });
    window.addEventListener("resize", onRevealScroll);
    window.addEventListener("hashchange", onRevealScroll);

    // --- Count-up numbers -----------------------------------------------
    const countEls = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
    const countIo = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          countIo.unobserve(e.target);
          const el = e.target as HTMLElement;
          const to = Number(el.dataset.count);
          const from = Number(el.dataset.countFrom ?? 0);
          if (reduced) {
            el.textContent = String(to);
            continue;
          }
          const start = performance.now();
          const dur = 1600;
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - t, 4);
            el.textContent = String(Math.round(from + (to - from) * eased));
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.2 },
    );
    countEls.forEach((el) => countIo.observe(el));

    // --- Parallax ---------------------------------------------------------
    const parallaxEls = reduced
      ? []
      : Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let frame = 0;
    const updateParallax = () => {
      frame = 0;
      const vh = window.innerHeight;
      for (const el of parallaxEls) {
        const host = el.parentElement;
        if (!host) continue;
        const r = host.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) continue;
        const speed = Number(el.dataset.parallax) || 0.15;
        // 0 when the host is centred in the viewport.
        const offset = (r.top + r.height / 2 - vh / 2) * -speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateParallax);
    };
    if (parallaxEls.length) {
      updateParallax();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    }

    return () => {
      window.removeEventListener("scroll", onRevealScroll);
      window.removeEventListener("resize", onRevealScroll);
      window.removeEventListener("hashchange", onRevealScroll);
      if (revealFrame) cancelAnimationFrame(revealFrame);
      countIo.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  return null;
}
