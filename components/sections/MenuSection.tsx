import Image from "next/image";
import type { MenuData } from "@/types/templates.types";
import { MenuTabs } from "@/components/sections/MenuTabs";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** The website's Our Menu page: courses with every dish and price, then a nudge to book */
export const MenuSection = ({ data }: { data?: MenuData }) => {
  if (!data) return null;
  const { cta } = data;

  return (
    <section id={data.id} className="scroll-mt-20 bg-[var(--color-bg-subtle)] py-[var(--section-gap)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading align="center" label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} />
        <div data-reveal>
          <MenuTabs data={data} />
        </div>

        {/* the four kinds of food served, as photo tiles */}
        <ul className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {data.courses.map((course, index) => (
            <li
              key={course.id}
              data-reveal
              data-reveal-delay={(index % 4) * 80}
              className="group relative aspect-[4/5] overflow-hidden rounded-3xl sm:aspect-[4/3] lg:aspect-[4/5]"
            >
              <Image quality={90} src={course.image} alt={course.imageAlt} fill sizes="(min-width: 1024px) 300px, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-dark-90)] via-transparent to-transparent" />
              <p className="absolute inset-x-0 bottom-0 p-4 font-heading text-2xl font-semibold text-[var(--color-white)] sm:p-6 sm:text-3xl">{course.title}</p>
            </li>
          ))}
        </ul>

        <div
          data-reveal
          className="mt-5 flex flex-col items-start justify-between gap-5 rounded-3xl bg-[var(--color-primary)] p-6 text-[var(--color-white)] sm:flex-row sm:items-center sm:p-8"
        >
          <p className="font-heading text-2xl italic leading-snug sm:text-3xl">{cta.text}</p>
          <a
            href={cta.buttonUrl}
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--color-white)] px-6 py-3 text-sm font-medium tracking-[0.04em] text-[var(--color-primary)] transition-colors hover:bg-[var(--color-gold)] hover:text-[var(--color-white)]"
          >
            {cta.buttonText}
            <Icon name="LuArrowRight" className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.4} />
          </a>
        </div>
      </div>
    </section>
  );
};
