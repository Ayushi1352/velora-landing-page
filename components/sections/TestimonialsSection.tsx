import Image from "next/image";
import type { TestimonialsData } from "@/types/templates.types";
import { TestimonialSlider } from "@/components/sections/TestimonialSlider";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Stars shown in the rating row; `rating` (templates.json) of them are filled */
const MAX_STARS = 5;

export const TestimonialsSection = ({ data }: { data?: TestimonialsData }) => {
  if (!data) return null;
  const rating = Math.min(Math.max(Math.round(data.rating), 0), MAX_STARS);

  return (
    <section id={data.id} className="scroll-mt-20 bg-[var(--color-bg-alt)] py-[var(--section-gap)]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
        <div>
          <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} />
          {/* guest photos, the average rating and the stars */}
          <div data-reveal className="mt-8 flex items-center gap-4">
            <span className="flex -space-x-3">
              {data.items.slice(0, 4).map((item) => (
                <span key={item.id} className="relative size-12 overflow-hidden rounded-full border-[0.1875rem] border-[var(--color-bg-alt)]">
                  <Image src={item.image} alt="" fill sizes="48px" className="object-cover" />
                </span>
              ))}
            </span>
            <span>
              <span className="block font-heading text-3xl font-semibold leading-none text-[var(--color-heading)]">{data.badge.value}</span>
              <span className="text-sm text-[var(--color-text-muted)]">{data.badge.label}</span>
            </span>
          </div>
          <p data-reveal className="mt-5 flex gap-1" role="img" aria-label={data.ratingLabel.replace("{rating}", String(data.rating))}>
            {Array.from({ length: MAX_STARS }, (_, n) => (
              <Icon key={n} name="FaStar" className={`size-5 ${n < rating ? "text-[var(--color-gold-bright)]" : "text-[var(--color-border)]"}`} />
            ))}
          </p>
        </div>

        <div data-reveal className="relative overflow-hidden rounded-[2.5rem] rounded-tl-[6rem] bg-[var(--color-primary)] p-6 sm:p-12">
          <div aria-hidden="true" className="absolute -right-20 -top-20 size-72 rounded-full bg-[var(--color-gold-30)] blur-3xl" />
          <TestimonialSlider data={data} />
        </div>
      </div>
    </section>
  );
};
