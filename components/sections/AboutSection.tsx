import Image from "next/image";
import type { AboutData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** The website's About Us page: the restaurant's story and what Velora offers */
export const AboutSection = ({ data }: { data?: AboutData }) => {
  if (!data) return null;
  const { why } = data;

  return (
    <section id={data.id} className="scroll-mt-20 bg-[var(--color-bg-alt)] py-[var(--section-gap)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* on desktop the photo column stretches to the height of the text column, so both start and end level */}
        <div className="grid items-center gap-12 lg:grid-cols-[32rem_1fr] lg:items-stretch lg:gap-16">
          <div className="lg:order-2">
            <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} />
            <div data-reveal className="mt-6 space-y-4 leading-relaxed text-[var(--color-text-muted)]">
              {data.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ul data-reveal className="mt-7 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {data.features.map((feature) => (
                <li key={feature.id} className="group flex items-center gap-4 py-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--color-gold-10)] text-[var(--color-gold)] transition-colors group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-white)]">
                    <Icon name={feature.icon} className="size-[1.375rem]" strokeWidth={1.6} />
                  </span>
                  <span className="font-heading text-xl font-semibold text-[var(--color-heading)]">{feature.title}</span>
                  <span className="ml-auto text-right text-sm text-[var(--color-text-subtle)] max-sm:hidden">{feature.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* one tall arched photo with a round inset photo and the signature tag */}
          <div data-reveal className="relative mx-auto w-full max-w-md sm:max-w-lg lg:order-1">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] lg:aspect-auto lg:h-full lg:min-h-[34rem]">
              <Image quality={90} src={data.primaryImage} alt={data.primaryImageAlt} fill sizes="(min-width: 640px) 512px, 92vw" className="object-cover" />
            </div>
            <div className="absolute -right-2 bottom-24 size-32 overflow-hidden rounded-full border-[0.375rem] border-[var(--color-bg-alt)] shadow-[0_1.125rem_2.5rem_-0.75rem_var(--color-shadow-about-photo)] sm:-right-8 sm:size-40">
              <Image quality={90} src={data.secondaryImage} alt={data.secondaryImageAlt} fill sizes="160px" className="object-cover" />
            </div>
            <div className="absolute -bottom-5 left-4 rounded-3xl bg-[var(--color-primary)] px-6 py-4 text-[var(--color-white)] shadow-[0_1.25rem_3.125rem_-1.25rem_var(--color-shadow-about-badge)] sm:left-6">
              <p className="font-script text-4xl leading-none text-[var(--color-gold-light)]">{data.badge.script}</p>
              <p className="mt-2 max-w-[10rem] text-xs uppercase leading-snug tracking-[0.15em] text-[var(--color-white-80)]">{data.badge.label}</p>
            </div>
          </div>
        </div>

        {/* What we do: a photo tile with the heading, beside four service tiles */}
        <div className="mt-24 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 lg:gap-5">
          <div className="relative isolate flex min-h-[24rem] flex-col justify-end overflow-hidden rounded-3xl p-7 sm:col-span-2 sm:p-10 lg:row-span-2">
            <Image quality={90} src={why.image} alt={why.imageAlt} fill sizes="(min-width: 1024px) 620px, 100vw" className="-z-20 object-cover" />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-gradient-to-t from-[var(--color-heading)] via-[var(--color-heading-80)] to-[var(--color-heading-20)]"
            />
            <SectionHeading tone="light" label={why.label} titleTop={why.titleTop} titleAccent={why.titleAccent} description={why.description} />
          </div>
          {why.items.map((item, index) => {
            const filled = index === 0 || index === 3;
            return (
              <div
                key={item.id}
                data-reveal
                data-reveal-delay={(index % 2) * 90}
                className={`group flex flex-col rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7 ${
                  filled ? "bg-[var(--color-primary)] text-[var(--color-white)]" : "bg-[var(--color-bg-main)] text-[var(--color-heading)] ring-1 ring-[var(--color-border)]"
                }`}
              >
                <div className="flex items-start justify-between">
                  <span
                    className={`grid size-[3.25rem] place-items-center rounded-full transition-transform duration-300 group-hover:-rotate-12 ${
                      filled ? "bg-[var(--color-white-10)] text-[var(--color-gold-light)]" : "bg-[var(--color-gold-10)] text-[var(--color-gold)]"
                    }`}
                  >
                    <Icon name={item.icon} className="size-[1.625rem]" strokeWidth={1.5} />
                  </span>
                  <span className={`font-heading text-lg italic ${filled ? "text-[var(--color-white-60)]" : "text-[var(--color-text-subtle)]"}`}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-auto pt-8 font-heading text-2xl font-semibold">{item.title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${filled ? "text-[var(--color-white-80)]" : "text-[var(--color-text-muted)]"}`}>{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
