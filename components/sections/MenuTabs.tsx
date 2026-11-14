"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import type { MenuData } from "@/types/templates.types";

/** One course at a time: tabs on top, an arched photo of the course beside its dishes and prices */
export const MenuTabs = ({ data }: { data: MenuData }) => {
  const { categories } = data;
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // arrow keys move between the tabs, as a tab list should
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + categories.length) % categories.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="mt-10">
      <div
        role="tablist"
        aria-label={data.tabsLabel}
        onKeyDown={onKeyDown}
        className="mx-auto flex w-fit max-w-full gap-0.5 overflow-x-auto rounded-full [scrollbar-width:none] sm:gap-1 [&::-webkit-scrollbar]:hidden bg-[var(--color-bg-main)] p-1.5 ring-1 ring-[var(--color-border)]"
      >
        {categories.map((category, index) => {
          const selected = index === active;
          return (
            <button
              key={category.id}
              ref={(el) => {
                tabs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`menu-tab-${category.id}`}
              aria-selected={selected}
              aria-controls={`menu-panel-${category.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              className={`whitespace-nowrap rounded-full px-3.5 py-2.5 text-sm max-[359px]:px-3 font-medium tracking-[0.04em] transition-colors sm:px-7 ${
                selected ? "bg-[var(--color-primary)] text-[var(--color-white)]" : "text-[var(--color-heading)] hover:text-[var(--color-gold)]"
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      {categories.map((category, index) => (
        <div
          key={category.id}
          role="tabpanel"
          id={`menu-panel-${category.id}`}
          aria-labelledby={`menu-tab-${category.id}`}
          hidden={index !== active}
          // the display class has to follow `hidden` too, or `grid` would show every course at once
          className={`${index === active ? "grid" : "hidden"} mt-10 items-center gap-8 md:items-stretch transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] starting:translate-y-4 starting:opacity-0 md:grid-cols-[0.75fr_1.25fr] md:gap-10 lg:gap-16`}
        >
          {/* from tablets up the photo has no height of its own: it stretches to exactly the height of the dish list beside it */}
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-t-[999px] rounded-b-[2rem] ring-1 ring-[var(--color-gold-30)] ring-offset-4 ring-offset-[var(--color-bg-subtle)] md:aspect-auto md:h-full md:max-w-none">
            <Image quality={90} src={category.image} alt={category.imageAlt} fill sizes="(min-width: 1024px) 440px, (min-width: 768px) 36vw, 92vw" className="object-cover" />
          </div>

          <div className="min-w-0">
            <h3 className="font-heading text-3xl font-semibold leading-tight text-[var(--color-heading)] sm:text-4xl">
              {category.titleTop} <span className="italic text-[var(--color-primary)]">{category.titleAccent}</span>
            </h3>
            <ul className="mt-6 divide-y divide-dashed divide-[var(--color-border)]">
              {category.items.map((item) => (
                <li key={item.id} className="py-5">
                  {/* name and price on one line, joined by a dotted leader */}
                  <div className="flex items-baseline gap-3">
                    <h4 className="font-heading text-xl font-semibold text-[var(--color-heading)] sm:text-2xl">{item.name}</h4>
                    <span aria-hidden="true" className="min-w-6 flex-1 translate-y-[-0.25rem] border-b-2 border-dotted border-[var(--color-gold-50)]" />
                    <span className="whitespace-nowrap font-heading text-xl font-semibold text-[var(--color-gold)] sm:text-2xl">{item.price}</span>
                  </div>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
};
