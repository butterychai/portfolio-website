"use client";

interface SectionHeaderProps {
  title: string;
  /** Optional subtitle text displayed below the title */
  subtitle?: string;
}

export default function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-12 md:mb-16">
      <h2 className="heading-section">{title}</h2>
      <div className="accent-line" aria-hidden="true" />
      {subtitle && (
        <p className="text-body mt-4 max-w-xl">{subtitle}</p>
      )}
    </div>
  );
}
