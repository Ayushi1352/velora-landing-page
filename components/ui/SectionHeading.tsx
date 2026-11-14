type Props = {
  label: string;
  titleTop: string;
  titleAccent: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
};

/** Section intro used across the page: gold label between hairlines, serif title with an italic highlight, optional text */
export const SectionHeading = ({ label, titleTop, titleAccent, description, align = "left", tone = "dark", className = "" }: Props) => {
  const center = align === "center";
  const light = tone === "light";

  return (
    <div data-reveal className={`${center ? "mx-auto max-w-2xl text-center" : "max-w-xl"} ${className}`}>
      <p
        className={`inline-flex items-center gap-3 font-sans text-xs font-medium uppercase tracking-[0.3em] ${
          light ? "text-[var(--color-gold-light)]" : "text-[var(--color-gold)]"
        }`}
      >
        <span className="h-px w-8 bg-current" aria-hidden="true" />
        {label}
        {center && <span className="h-px w-8 bg-current" aria-hidden="true" />}
      </p>
      <h2
        className={`mt-4 font-heading text-[2.375rem] font-semibold leading-[1.05] tracking-[-0.01em] sm:text-5xl lg:text-[3.5rem] ${
          light ? "text-[var(--color-white)]" : "text-[var(--color-heading)]"
        }`}
      >
        {/* from tablets up the highlight always starts its own line, like the titles on the Velora website */}
        {titleTop} <span className={`italic sm:block ${light ? "text-[var(--color-gold-light)]" : "text-[var(--color-primary)]"}`}>{titleAccent}</span>
      </h2>
      {description && (
        <p className={`mt-5 leading-relaxed ${light ? "text-[var(--color-white-70)]" : "text-[var(--color-text-muted)]"}`}>{description}</p>
      )}
    </div>
  );
};
