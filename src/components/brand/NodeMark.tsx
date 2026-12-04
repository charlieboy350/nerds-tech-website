/**
 * The lattice "N" from the logo, redrawn as a single-colour line mark.
 * Inherits colour from `currentColor`; the accent nodes use `accent`.
 */
export default function NodeMark({
  className,
  accent = "var(--color-signal)",
  title,
}: {
  className?: string;
  accent?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <g fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round">
        <path d="M30 98V30M98 98V30M30 30l68 68M30 64h22M76 64h22M30 64l34-34M98 64L64 98" />
      </g>
      <g fill="currentColor">
        <circle cx="30" cy="30" r="8" />
        <circle cx="30" cy="98" r="8" />
        <circle cx="98" cy="30" r="8" />
        <circle cx="98" cy="98" r="8" />
      </g>
      <g fill={accent}>
        <circle cx="64" cy="64" r="9" />
        <circle cx="30" cy="64" r="6" />
        <circle cx="98" cy="64" r="6" />
      </g>
    </svg>
  );
}
