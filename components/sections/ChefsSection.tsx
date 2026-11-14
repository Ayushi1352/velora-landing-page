import Image from "next/image";
import type { ChefsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** The website's Our Chefs page: one card per chef, the photo filling one side and the details on the other */
export const ChefsSection = ({ data }: { data?: ChefsData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="scroll-mt-20 bg-[var(--color-bg-main)] py-[var(--section-gap)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} />
          <p data-reveal className="max-w-md leading-relaxed text-[var(--color-text-muted)]">
            {data.description}
          </p>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:gap-6">
          {data.chefs.map((chef, index) => (
            <li
              key={chef.id}
              data-reveal
              data-reveal-delay={index * 120}
              className="group grid overflow-hidden rounded-[2rem] bg-[var(--color-bg-subtle)] ring-1 ring-[var(--color-border)] transition-shadow duration-500 hover:shadow-[0_1.5rem_3rem_-1.5rem_var(--color-shadow-card)] lg:grid-cols-[0.85fr_1.15fr]"
            >
              {/* on desktop the photo has no height of its own and fills the full height of the card */}
              <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto">
                <Image
                  quality={90}
                  src={chef.image}
                  alt={chef.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 280px, (min-width: 768px) 46vw, 92vw"
                  className="object-cover object-[center_25%] transition-transform duration-700 group-hover:scale-[1.05]"
                />
              </div>

              <div className="flex flex-col p-6 sm:p-8">
                <p className="w-fit rounded-full bg-[var(--color-gold-10)] px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">{chef.role}</p>
                <h3 className="mt-4 font-heading text-3xl font-semibold text-[var(--color-heading)] sm:text-4xl">{chef.name}</h3>
                <span aria-hidden="true" className="mt-4 h-px w-12 bg-[var(--color-gold)]" />
                <p className="mt-4 leading-relaxed text-[var(--color-text-muted)]">{chef.bio}</p>

                {/* signature and social links share the bottom row of the card */}
                <div className="mt-auto flex items-center justify-between gap-4 border-t border-[var(--color-border)] pt-5 max-lg:mt-6">
                  <p aria-hidden="true" className="font-script text-3xl leading-none text-[var(--color-primary)]">
                    {chef.name}
                  </p>
                  <div className="flex gap-2">
                    {data.socialLinks.map((social) => (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={data.socialLabel.replace("{name}", chef.name).replace("{network}", social.label)}
                        className="grid size-10 place-items-center rounded-full bg-[var(--color-bg-main)] text-[var(--color-heading)] ring-1 ring-[var(--color-border)] transition-colors hover:bg-[var(--color-primary)] hover:text-[var(--color-white)] hover:ring-[var(--color-primary)]"
                      >
                        <Icon name={social.icon} className="size-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
