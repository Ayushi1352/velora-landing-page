import Image from "next/image";
import type { CompanyData, FooterData, LinkItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";

/** Fills `{year}` in the copyright line; cached so the footer can still be prerendered. */
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

const heading = "text-xs font-medium uppercase tracking-[0.3em] text-[var(--color-gold-bright)]";

// The footer shows the light logo, the header menu (`links`) and the restaurant contact details.
export const Footer = async ({ data, company, links = [] }: { data?: FooterData; company: CompanyData; links?: LinkItem[] }) => {
  if (!data) return null;
  const copyright = data.copyrightText.replace("{year}", String(await currentYear()));

  return (
    <footer className="relative overflow-hidden bg-[var(--color-bg-dark)] text-[var(--color-white-70)]">
      {/* oversized brand word behind the footer */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[0.22em] left-1/2 -translate-x-1/2 select-none font-heading text-[26vw] font-semibold italic leading-none text-[var(--color-white-3)] lg:text-[13rem]"
      >
        {company.name}
      </span>

      <div className="relative mx-auto max-w-7xl px-4 pb-6 pt-12 sm:px-6 lg:px-8">
        {/* logo, tagline and description beside the social links */}
        <div className="flex flex-col gap-6 border-b border-[var(--color-white-10)] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Image src={company.logoLight} alt={company.name} width={company.logoWidth} height={company.logoHeight} sizes="200px" className="h-auto w-44" />
            <p className="mt-5 font-heading text-2xl italic text-[var(--color-white)]">{data.tagline}</p>
            <p className="mt-2 max-w-md text-sm leading-relaxed">{data.description}</p>
          </div>
          <div className="flex gap-3">
            {data.socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="grid size-11 place-items-center rounded-full bg-[var(--color-white-5)] text-[var(--color-white)] ring-1 ring-[var(--color-white-10)] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-gold)]"
              >
                <Icon name={social.icon} className="size-[1.125rem]" />
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-8 py-8 lg:grid-cols-2 lg:gap-12">
          <nav aria-label={data.quickLinksTitle}>
            <h2 className={heading}>{data.quickLinksTitle}</h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              {links.map((link) => (
                <li key={link.id}>
                  <a href={link.url} className="text-[var(--color-white)] transition-colors hover:text-[var(--color-gold-light)]">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={heading}>{data.contactTitle}</h2>
            <ul className="mt-4 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
              {company.contactItems.map((item) => {
                const external = item.url.startsWith("http");
                const text = item.lines.join(" ");
                return (
                  <li key={item.id} className="flex min-w-0 items-start gap-3">
                    <Icon name={item.icon} className="mt-0.5 size-4 shrink-0 text-[var(--color-gold-bright)]" />
                    {item.url ? (
                      <a
                        href={item.url}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        className="min-w-0 break-words transition-colors hover:text-[var(--color-white)] hover:underline hover:underline-offset-4"
                      >
                        {text}
                      </a>
                    ) : (
                      <span>{text}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 rounded-full bg-[var(--color-white-5)] px-6 py-4 text-center text-xs ring-1 ring-[var(--color-white-10)] sm:flex-row sm:text-left">
          <p>{copyright}</p>
          <p className="font-medium uppercase tracking-[0.3em] text-[var(--color-white)]">
            {data.motto.map((word, index) => (
              <span key={word}>
                {index > 0 && <span className="text-[var(--color-gold-bright)]"> • </span>}
                {word}
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
};
