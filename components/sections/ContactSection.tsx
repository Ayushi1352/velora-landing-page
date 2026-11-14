import type { CompanyData, ContactData, ReservationFormData } from "@/types/templates.types";
import { ReservationForm } from "@/components/sections/ReservationForm";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

const box = "flex items-center gap-3 rounded-2xl p-2 transition-colors";

/** One split card: contact details on the dark side, the booking form on the light side (the website's Contact Us and Book a Table pages in one) */
export const ContactSection = ({ data, form, company }: { data?: ContactData; form?: ReservationFormData; company: CompanyData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="scroll-mt-20 bg-[var(--color-bg-subtle)] py-[var(--section-gap)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-[2.5rem] bg-[var(--color-bg-main)] shadow-[0_1.875rem_5rem_-2.5rem_var(--color-shadow-contact-card)] lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative isolate overflow-hidden bg-[var(--color-bg-dark)] p-7 sm:p-9 lg:p-10">
            <div aria-hidden="true" className="absolute -bottom-24 -left-24 -z-10 size-80 rounded-full bg-[var(--color-primary)] blur-3xl" />
            <SectionHeading tone="light" label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} />

            <ul data-reveal className="mt-7 grid gap-x-4 gap-y-2 sm:grid-cols-2">
              {company.contactItems.map((item) => {
                const external = item.url.startsWith("http");
                const body = (
                  <>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--color-white-10)] text-[var(--color-gold-bright)] transition-colors group-hover:bg-[var(--color-gold)] group-hover:text-[var(--color-white)]">
                      <Icon name={item.icon} className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-medium uppercase tracking-[0.15em] text-[var(--color-white-50)]">{item.title}</span>
                      <span className="block break-words text-sm text-[var(--color-white)]">{item.lines.join(" ")}</span>
                    </span>
                  </>
                );
                return (
                  <li key={item.id}>
                    {/* working hours have no link, so they show as plain text */}
                    {item.url ? (
                      <a
                        href={item.url}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        className={`group ${box} hover:bg-[var(--color-white-5)]`}
                      >
                        {body}
                      </a>
                    ) : (
                      <div className={box}>{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* the grid row stretches both sides of the card to the same height; on desktop the request box takes up any spare height */}
          <div data-reveal className="flex flex-col p-7 sm:p-9 lg:p-10">
            <p className="inline-flex w-fit items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-[var(--color-gold)]">
              <span className="h-px w-8 bg-current" aria-hidden="true" />
              {data.form.label}
            </p>
            <h3 className="mt-3 font-heading text-3xl font-semibold text-[var(--color-heading)] sm:text-4xl">{data.form.title}</h3>
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">{data.form.description}</p>
            <ReservationForm data={form} />
          </div>
        </div>
      </div>
    </section>
  );
};
