"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Close, Play } from "./icons";
import { getLenis } from "./motion";
import { images } from "./site-data";

const VIDEO_SRC = "/video/mill-operations.mp4";

export function OperationsBanner() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      getLenis()?.stop();
    }
    if (!open && d.open) d.close();
    if (!open) getLenis()?.start();
  }, [open]);

  return (
    <section id="operations" className="relative isolate overflow-hidden bg-navy-deep">
      {/* Ambient background: the mill floor video, softened so its portrait
          resolution reads well at full width. */}
      <video
        className="absolute inset-0 -z-20 size-full scale-110 object-cover blur-[2px] transition-transform duration-[2000ms]"
        src={VIDEO_SRC}
        poster={images.weaving}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="absolute inset-0 -z-10 bg-navy/80" />

      <div className="wrap grid items-center gap-10 py-20 md:grid-cols-[1fr_auto] md:py-24">
        <div className="text-center md:text-left">
          <p data-reveal="up" className="eyebrow text-white/85!">From Yarn to Woven Fabric</p>
          <h2
            data-reveal="up"
            style={{ "--delay": "100ms" } as CSSProperties}
            className="heading mt-5 text-[44px] text-white! sm:text-[58px]"
          >Our Operations</h2>
          <p
            data-reveal="up"
            style={{ "--delay": "200ms" } as CSSProperties}
            className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/85 max-md:mx-auto sm:text-[19px]">
            Precision, consistency and care at every stage of textile manufacturing.
          </p>
          <button
            type="button"
            data-reveal="up"
            style={{ "--delay": "300ms" } as CSSProperties}
            onClick={() => setOpen(true)}
            className="mt-8 inline-flex items-center gap-3 rounded-md border border-white/30 bg-white/10 py-2.5 pl-2.5 pr-5 text-[14px] font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
          >
            <span className="play-ring grid size-8 place-items-center rounded-full bg-white text-navy">
              <Play size={14} />
            </span>
            Watch the Mill Floor
          </button>
        </div>

        {/* Crisp portrait preview of the same clip, framed at its native ratio. */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Play mill floor video"
          data-reveal="zoom"
          style={{ "--delay": "200ms" } as CSSProperties}
          className="group relative mx-auto hidden aspect-[9/16] w-[230px] overflow-hidden rounded-xl border-4 border-white/15 shadow-2xl md:block lg:w-[250px]"
        >
          <video
            className="size-full object-cover"
            src={VIDEO_SRC}
            poster={images.weaving}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
          <span className="absolute inset-0 grid place-items-center bg-navy/10 transition-colors group-hover:bg-navy/30">
            <span className="play-ring grid size-14 place-items-center rounded-full bg-white/90 text-navy shadow-lg transition-transform duration-300 group-hover:scale-110">
              <Play size={20} />
            </span>
          </span>
        </button>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        className="m-auto bg-transparent p-0 backdrop:bg-black/80"
      >
        {open && (
          <div className="relative">
            <video
              className="max-h-[85vh] w-auto rounded-lg"
              src={VIDEO_SRC}
              autoPlay
              controls
              playsInline
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close video"
              className="absolute -right-3 -top-3 grid size-9 place-items-center rounded-full bg-white text-navy shadow"
            >
              <Close size={18} />
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
