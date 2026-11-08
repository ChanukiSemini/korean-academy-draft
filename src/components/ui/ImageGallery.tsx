"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import type { GalleryItem } from "@/lib/content";
import "./ImageGallery.css";

type Props = { items: GalleryItem[]; filterable?: boolean };

/** Masonry gallery with category filters and a keyboard-accessible lightbox. */
export default function ImageGallery({ items, filterable }: Props) {
  const categories = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
  const [cat, setCat] = useState("All");
  const [active, setActive] = useState<number | null>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const shown = cat === "All" ? items : items.filter((i) => i.category === cat);

  const close = useCallback(() => {
    setActive(null);
    trigger.current?.focus();
  }, []);
  const step = useCallback((d: number) => setActive((a) => (a === null ? a : (a + d + shown.length) % shown.length)), [shown.length]);

  useEffect(() => {
    if (active === null) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [active, close, step]);

  const current = active !== null ? shown[active] : null;

  return (
    <div className="gallery">
      {filterable && (
        <div className="gallery__filters" role="group" aria-label="Filter photos by category">
          {categories.map((c) => (
            <button key={c} className={`gallery__chip ${cat === c ? "is-active" : ""}`} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
      )}
      <ul className="gallery__grid">
        {shown.map((item, i) => (
          <li key={item.caption} className={`gallery__item ${item.tall ? "is-tall" : ""}`}>
            <button
              className="gallery__open"
              aria-label={`Open photo: ${item.caption}`}
              onClick={(e) => { trigger.current = e.currentTarget; setActive(i); }}
            >
              <Image src={item.src} alt={item.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="gallery__img" />
              <span className="gallery__veil">
                <span className="gallery__cap">{item.caption}</span>
                <Expand size={18} aria-hidden="true" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.caption} onClick={close}>
          <button ref={closeRef} className="lightbox__close" onClick={close} aria-label="Close image"><X size={24} /></button>
          <button className="lightbox__nav lightbox__nav--prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous image"><ChevronLeft size={28} /></button>
          <figure className="lightbox__fig" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox__frame">
              <Image src={current.src} alt={current.alt} fill sizes="90vw" className="lightbox__img" />
            </div>
            <figcaption>{current.caption}</figcaption>
          </figure>
          <button className="lightbox__nav lightbox__nav--next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next image"><ChevronRight size={28} /></button>
        </div>
      )}
    </div>
  );
}

