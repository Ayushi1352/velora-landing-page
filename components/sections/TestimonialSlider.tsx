"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { TestimonialItem, TestimonialsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";

const AUTOPLAY_MS = 6000;

const arrowClass =
  "grid size-11 place-items-center rounded-full border border-[var(--color-white-20)] text-[var(--color-white)] transition-colors hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)]";

const Quote = ({ item, className }: { item: TestimonialItem; className: string }) => (
  <blockquote className={className}>
    <p className="font-heading text-xl italic leading-relaxed text-[var(--color-white)] sm:text-[1.75rem] sm:leading-snug">{item.quote}</p>
    <footer className="mt-6 flex items-center gap-4 sm:mt-8">
      <span className="relative size-14 shrink-0 overflow-hidden rounded-full ring-2 ring-[var(--color-gold-50)] ring-offset-2 ring-offset-[var(--color-primary)]">
        <Image src={item.image} alt="" fill sizes="56px" className="object-cover" />
      </span>
      <span>
        <span className="block font-heading text-xl font-semibold text-[var(--color-white)]">{item.name}</span>
        <span className="text-sm text-[var(--color-gold-light)]">{item.role}</span>
      </span>
    </footer>
  </blockquote>
);

/** One quote at a time on the wine card; moves on by itself and waits while the visitor hovers it */
export const TestimonialSlider = ({ data }: { data: TestimonialsData }) => {
  const { items } = data;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const item = items[index];
  const go = (step: number) => setIndex((current) => (current + step + items.length) % items.length);

  useEffect(() => {
    if (paused || items.length < 2) return;
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % items.length), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [index, paused, items.length]);

  return (
    <div className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <Icon name="FaQuoteLeft" className="size-12 text-[var(--color-gold-bright)]" />
      <div className="mt-6 grid" aria-live="polite">
        {/* every quote takes up the same cell unseen, so the card keeps the height of the longest one and the controls never jump */}
        {items.map((testimonial) => (
          <Quote key={testimonial.id} item={testimonial} className="invisible col-start-1 row-start-1" />
        ))}
        {/* keyed by slide, so each new quote fades in */}
        <Quote
          key={index}
          item={item}
          className="col-start-1 row-start-1 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] starting:translate-y-7 starting:opacity-0"
        />
      </div>

      <div className="mt-8 flex items-center gap-3 border-t border-[var(--color-white-10)] pt-6 sm:mt-10">
        <div className="mr-auto flex flex-wrap gap-2">
          {items.map((testimonial, n) => (
            <button
              key={testimonial.id}
              type="button"
              aria-label={data.showLabel.replace("{name}", testimonial.name)}
              aria-current={n === index}
              onClick={() => setIndex(n)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                n === index ? "w-8 bg-[var(--color-gold-bright)]" : "w-3 bg-[var(--color-white-20)] hover:bg-[var(--color-white-40)]"
              }`}
            />
          ))}
        </div>
        {/* on phones the dots already show the position, and the row has no room for the count */}
        <span className="whitespace-nowrap font-heading text-lg italic text-[var(--color-white-60)] max-sm:hidden">
          {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
        <button type="button" aria-label={data.previousLabel} onClick={() => go(-1)} className={arrowClass}>
          <Icon name="LuChevronLeft" className="size-5" strokeWidth={2.2} />
        </button>
        <button type="button" aria-label={data.nextLabel} onClick={() => go(1)} className={arrowClass}>
          <Icon name="LuChevronRight" className="size-5" strokeWidth={2.2} />
        </button>
      </div>
    </div>
  );
};
