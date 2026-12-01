import Image from "next/image";
import type { HeroData, MenuCategory } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";

/** Plays once on load (CSS @starting-style), so the hero never waits for JavaScript */
const enter = "transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] starting:translate-y-7 starting:opacity-0";

// the ticker under the hero lists every dish on the menu (`categories`)
export const HeroSection = ({ data, categories = [] }: { data?: HeroData; categories?: MenuCategory[] }) => {
  if (!data) return null;
  const dishes = categories.flatMap((category) => category.items);

  return (
    <div id={data.id}>
      {/*
        Exactly one screen tall (svh, so mobile browser bars never push it past the fold). Sizes and gaps inside
        also follow the screen height, so the whole banner fits on short laptop and landscape screens too.
        On desktop it is never taller than 3/4 of the page width, so a zoomed-out browser or a portrait monitor
        does not stretch it into a tall strip with an over-zoomed photo (1920×1080 and 2560×1440 still fill the screen).
      */}
      <section className="relative isolate flex h-[100svh] min-h-[34rem] flex-col overflow-hidden bg-[var(--color-bg-dark)] lg:max-h-[calc(min(100vw,120rem)*0.75)]">
        <Image
          src={data.image}
          alt={data.imageAlt}
          fill
          preload
          quality={90}
          sizes="100vw"
          className="-z-20 object-cover object-[60%_center] lg:object-[85%_center]"
        />
        {/* dark from the bottom on phones, from the left on desktop, so the text always stays readable */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-[var(--color-bg-dark)] via-[var(--color-bg-dark-80)] to-[var(--color-bg-dark-50)] lg:bg-gradient-to-r lg:from-[var(--color-bg-dark)] lg:via-[var(--color-bg-dark-80)] lg:to-transparent"
        />
        <div aria-hidden="true" className="absolute -left-40 bottom-0 -z-10 size-[30rem] rounded-full bg-[var(--color-primary)] opacity-60 blur-[8rem]" />

        {/* the text sits in the middle of the space left between the header and the promises */}
        <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pb-[min(2.5rem,4svh)] pt-[max(6rem,12svh)] sm:px-6 lg:px-8">
          <div className={`min-w-0 max-w-3xl ${enter}`}>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-[var(--color-gold-30)] bg-[var(--color-white-5)] py-1.5 pl-1.5 pr-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold-light)] backdrop-blur sm:text-sm">
              <span className="grid size-7 place-items-center rounded-full bg-[var(--color-gold)] text-[var(--color-white)]">
                <Icon name={data.labelIcon} className="size-4" strokeWidth={2} />
              </span>
              {data.label}
            </p>
            {/* always exactly two lines: the size follows the screen width (and height) so "Flavors the Seasons" never wraps */}
            <h1 className="mt-[min(2rem,3.5svh)] whitespace-nowrap font-heading text-[length:min(6rem,calc((100vw-2rem)/9),11svh)] font-semibold leading-[1.05] text-[var(--color-white)]">
              <span className="block">{data.titleTop}</span>
              <span className="relative block w-fit italic text-[var(--color-gold-light)]">
                {data.titleAccent}
                <svg aria-hidden="true" viewBox="0 0 300 12" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full text-[var(--color-gold)]">
                  <path d="M2 9C60 3 180 1 298 6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="mt-[min(2.25rem,4.5svh)] max-w-md text-base leading-relaxed text-[var(--color-white-80)] sm:text-lg">{data.description}</p>
            <div className="mt-[min(2.25rem,4.5svh)]">
              <a
                href={data.buttonUrl}
                className="group inline-flex items-center gap-3 rounded-full bg-[var(--color-gold)] py-2 pl-7 pr-2 font-medium tracking-[0.04em] text-[var(--color-white)] shadow-[0_0.875rem_2.125rem_-0.75rem_var(--color-shadow-hero-button)] transition-colors hover:bg-[var(--color-white)] hover:text-[var(--color-primary)]"
              >
                {data.buttonText}
                <span className="grid size-10 place-items-center rounded-full bg-[var(--color-white)] text-[var(--color-primary)] transition-[transform,background-color,color] duration-300 group-hover:-rotate-45 group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-white)]">
                  <Icon name="LuArrowRight" className="size-[1.125rem]" strokeWidth={2.4} />
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* the three promises along the bottom of the banner; on phones only icon and title, so it all still fits on one screen */}
        <ul className={`relative mx-auto grid w-full max-w-7xl grid-cols-3 border-t border-[var(--color-white-15)] px-4 sm:px-6 lg:px-8 ${enter} delay-150`}>
          {data.features.map((feature, index) => (
            <li
              key={feature.id}
              className={`group flex flex-col items-center gap-2 py-4 text-center sm:py-5 md:flex-row md:items-center md:gap-4 md:px-6 md:py-[min(2rem,3.5svh)] md:text-left ${
                index > 0 ? "border-l border-[var(--color-white-15)]" : "md:pl-0"
              }`}
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[var(--color-gold-30)] text-[var(--color-gold-bright)] transition-colors group-hover:border-[var(--color-gold)] group-hover:bg-[var(--color-gold)] group-hover:text-[var(--color-white)] md:size-12">
                <Icon name={feature.icon} className="size-5 md:size-6" strokeWidth={1.6} />
              </span>
              <span>
                <span className="block font-heading text-base font-semibold leading-tight text-[var(--color-white)] sm:text-lg md:text-xl">{feature.title}</span>
                <span className="text-sm text-[var(--color-white-60)] max-lg:hidden">{feature.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* dish ticker; the list is doubled so the loop has no gap, and the copy is hidden from screen readers */}
      {dishes.length > 0 && (
        <div className="relative -mt-px overflow-hidden bg-[var(--color-primary)] py-4 text-[var(--color-white)]">
          <div className="flex w-max animate-marquee motion-reduce:animate-none">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
                {dishes.map((dish) => (
                  <li key={dish.id} className="flex items-center gap-7 whitespace-nowrap pl-7 font-heading text-2xl italic">
                    {dish.name}
                    <span aria-hidden="true" className="size-2 rotate-45 bg-[var(--color-gold-bright)]" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
