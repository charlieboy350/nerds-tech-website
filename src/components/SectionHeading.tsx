import type { ReactNode } from "react";

interface SectionHeadingProps {
  title: ReactNode;
  sub?: ReactNode;
  tone?: "light" | "dark";
  as?: "h2" | "h3";
}

/** Section opening: headline on the left, supporting line set against it on the right. */
export default function SectionHeading({ title, sub, tone = "light", as: Tag = "h2" }: SectionHeadingProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
      <Tag className="t-h2 text-balance lg:col-span-7">{title}</Tag>
      {sub && (
        <p className={`max-w-lg text-[17px] leading-relaxed lg:col-span-4 lg:col-start-9 ${tone === "dark" ? "text-on-ink" : "text-muted"}`}>
          {sub}
        </p>
      )}
    </div>
  );
}
