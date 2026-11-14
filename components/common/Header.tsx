"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { CompanyData, HeaderData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";

/** id of the landing page section a link points to ("#about" → "about") */
const sectionId = (url: string) => url.replace(/^#/, "");

/** Look of the header "Book a Table" pill (maroon, turns gold on hover) */
const ctaClass =
  "group inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] text-sm font-medium tracking-[0.04em] text-[var(--color-white)] shadow-[0_0.625rem_1.875rem_-0.75rem_var(--color-shadow-button)] transition-colors hover:bg-[var(--color-gold)]";

/** Keeps track of the section in the middle of the screen, so its link is shown as the current one */
const useActiveSection = (ids: string[]) => {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [ids]);

  return active;
};

export const Header = ({ data, company }: { data?: HeaderData; company: CompanyData }) => {
  const [ids] = useState(() => data?.navLinks.map((link) => sectionId(link.url)) ?? []);
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!data) return null;

  // the "Book a Table" button already leads to the reservation section, so its link is left out of both menus
  const menuLinks = data.navLinks.filter((link) => link.url !== data.buttonUrl);

  /** The logo scrolls back to the top and drops any "#section" from the address bar, without reloading the page */
  const goHome = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    window.scrollTo({ top: 0 });
    if (window.location.hash) history.pushState(null, "", window.location.pathname + window.location.search);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 mx-auto max-w-[120rem] px-3 pt-3 sm:px-4">
      {/* always a light floating pill, over the dark hero and the light sections alike */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 rounded-full bg-[var(--color-bg-main)] pl-5 pr-2.5 shadow-[0_0.75rem_2.5rem_-1rem_var(--color-shadow-header)] ring-1 ring-[var(--color-border)] sm:pl-6">
        <Link href={data.logoUrl} onClick={goHome} aria-label={data.homeLabel} className="shrink-0">
          <Image src={company.logo} alt={company.logoAlt} width={company.logoWidth} height={company.logoHeight} preload sizes="160px" className="h-auto w-28 sm:w-32" />
        </Link>

        <nav aria-label={data.mainNavLabel} className="hidden items-center gap-0.5 lg:flex">
          {menuLinks.map((link) => {
            const current = sectionId(link.url) === active;
            return (
              <a
                key={link.id}
                href={link.url}
                aria-current={current ? "location" : undefined}
                className={`rounded-full px-3.5 py-2 text-[0.875rem] font-medium tracking-[0.02em] transition-colors ${
                  current
                    ? "bg-[var(--color-primary-8)] text-[var(--color-primary)]"
                    : "text-[var(--color-heading)] hover:text-[var(--color-gold)]"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a href={data.buttonUrl} className={`${ctaClass} px-5 py-3 max-sm:hidden`}>
            {data.buttonText}
            <Icon name="LuArrowRight" className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.2} />
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? data.closeMenuLabel : data.openMenuLabel}
            className="grid size-11 place-items-center rounded-full border border-[var(--color-border)] text-[var(--color-heading)] transition-colors lg:hidden"
          >
            <Icon name={open ? "LuX" : "LuMenu"} className="size-6" />
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label={data.mobileNavLabel}
        // when open it is a card only as tall as its links, and scrolls if they do not fit on the screen
        className={`mx-auto mt-2 grid max-h-[calc(100dvh-6.5rem)] max-w-7xl overflow-hidden rounded-3xl bg-[var(--color-bg-main)] shadow-[0_1.25rem_3.125rem_-1.25rem_var(--color-shadow-menu)] transition-[grid-template-rows,opacity] duration-500 lg:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-y-auto">
          <ul className="flex flex-col px-5 py-4 sm:px-6">
            {menuLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.url}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between border-b border-[var(--color-border)] py-3.5 font-heading text-xl font-semibold transition-colors hover:text-[var(--color-primary)] ${
                    sectionId(link.url) === active ? "text-[var(--color-primary)]" : "text-[var(--color-heading-85)]"
                  }`}
                >
                  {link.label}
                  <Icon name="LuChevronRight" className="size-4 text-[var(--color-gold)]" strokeWidth={2.2} />
                </a>
              </li>
            ))}
            <li className="pt-5 sm:hidden">
              <a href={data.buttonUrl} onClick={() => setOpen(false)} className={`${ctaClass} w-full px-7 py-3.5`}>
                {data.buttonText}
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};
