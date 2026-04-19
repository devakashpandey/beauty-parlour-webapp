"use client";

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  light?: boolean;
}

export default function SectionHeader({
  label,
  title,
  description,
  align = "center",
  light = false,
}: SectionHeaderProps) {
  const alignment =
    align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col ${alignment} gap-3 mb-10 lg:mb-12`}>
      {label && (
        <span
          className={`text-[0.625rem] uppercase tracking-[0.25em] font-medium font-body ${
            light ? "text-cream/50" : "text-gold"
          }`}
        >
          {label}
        </span>
      )}
      <h2
        className={`font-heading text-2xl sm:text-3xl lg:text-[2.5rem] leading-tight font-medium ${
          light ? "text-cream" : "text-charcoal"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`max-w-lg text-sm leading-relaxed ${
            light ? "text-cream/60" : "text-charcoal-muted"
          }`}
        >
          {description}
        </p>
      )}
      <div className="section-divider mt-1" />
    </div>
  );
}
