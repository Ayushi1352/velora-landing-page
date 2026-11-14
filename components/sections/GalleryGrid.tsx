"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import type { GalleryData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";

const ViewerButton = ({ label, className, onClick, children }: { label: string; className: string; onClick: () => void; children: ReactNode }) => (
  <button
    type="button"
    aria-label={label}
    onClick={onClick}
    className={`absolute grid size-11 place-items-center rounded-full bg-[var(--color-white-10)] text-[var(--color-white)] backdrop-blur transition-colors hover:bg-[var(--color-gold)] ${className}`}
  >
    {children}
  </button>
);

/** Compact grid of square photos that opens each photo in a full-screen viewer */
export const GalleryGrid = ({ data }: { data: GalleryData }) => {
  const { items } = data;
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const show = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = (delta: number) => setIndex((i) => (i === null ? i : (i + delta + items.length) % items.length));
  const item = index === null ? null : items[index];

  return (
    <>
      {/* square tiles keep the section short: 12 photos make 4 rows on phones, 3 on tablets and 2 on desktop */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-4">
        {items.map((photo, i) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => show(i)}
            aria-label={data.openLabel.replace("{title}", photo.title)}
            data-reveal
            data-reveal-delay={(i % 6) * 60}
            className="group relative aspect-square cursor-zoom-in overflow-hidden rounded-xl bg-[var(--color-bg-panel)] sm:rounded-2xl"
          >
            <Image
              quality={90}
              src={photo.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 220px, (min-width: 768px) 25vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
            />
            <span className="absolute inset-0 flex items-end justify-between gap-3 bg-gradient-to-t from-[var(--color-bg-dark-90)] via-[var(--color-bg-dark-20)] to-transparent p-3 text-left opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 ">
              <span className="font-heading text-base font-semibold leading-snug text-[var(--color-white)] max-sm:hidden">{photo.title}</span>
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--color-gold)] text-[var(--color-white)] max-sm:ml-auto">
                <Icon name="LuPlus" className="size-[1.125rem]" strokeWidth={2.2} />
              </span>
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label={data.viewerLabel}
        onClose={() => setIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        className="m-auto h-[min(85dvh,56.25rem)] w-[calc(100%-2rem)] max-w-5xl bg-transparent p-0 backdrop:bg-[var(--color-black-85)] open:transition-[opacity,transform] open:duration-500 open:ease-[cubic-bezier(0.22,1,0.36,1)] open:starting:translate-y-5 open:starting:opacity-0"
      >
        {item && index !== null && (
          <figure className="relative flex h-full flex-col">
            <div className="relative flex-1">
              <Image quality={90} src={item.image} alt={item.title} fill sizes="100vw" className="object-contain" />
            </div>
            <figcaption className="pt-4 text-center font-heading text-xl text-[var(--color-white)]">
              {item.title}
              <span className="ml-3 font-sans text-xs text-[var(--color-white-60)]">
                {index + 1} / {items.length}
              </span>
            </figcaption>
            <ViewerButton label={data.closeLabel} className="right-2 top-2" onClick={() => dialog.current?.close()}>
              <Icon name="LuX" className="size-5" />
            </ViewerButton>
            <ViewerButton label={data.previousLabel} className="left-2 top-1/2 -translate-y-1/2" onClick={() => step(-1)}>
              <Icon name="LuChevronLeft" className="size-5" strokeWidth={2.2} />
            </ViewerButton>
            <ViewerButton label={data.nextLabel} className="right-2 top-1/2 -translate-y-1/2" onClick={() => step(1)}>
              <Icon name="LuChevronRight" className="size-5" strokeWidth={2.2} />
            </ViewerButton>
          </figure>
        )}
      </dialog>
    </>
  );
};
