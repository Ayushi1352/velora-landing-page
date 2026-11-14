import type { GalleryData } from "@/types/templates.types";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const GallerySection = ({ data }: { data?: GalleryData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="relative scroll-mt-20 overflow-hidden bg-[var(--color-bg-deep)] py-[var(--section-gap)]">
      {/* faint script watermark behind the heading */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 select-none whitespace-nowrap font-script text-[6rem] leading-none text-[var(--color-white-4)] sm:text-[10rem]"
      >
        {data.label}
      </span>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading align="center" tone="light" label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} />
        <div className="mt-10">
          <GalleryGrid data={data} />
        </div>
      </div>
    </section>
  );
};
