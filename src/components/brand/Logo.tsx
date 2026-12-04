/**
 * NerdsTech logo, drawn in the brand system.
 *
 * The mark keeps the original idea (an N built from nodes and edges) but is
 * reduced to what reads at 16px: two uprights, one diagonal, four corner
 * nodes, and a single signal-cyan node in the middle: the team at the centre
 * of every connection. Same geometry as the hero network's hub.
 */

export function LogoMark({
  className,
  tone = "ink",
  title,
}: {
  className?: string;
  tone?: "ink" | "paper";
  title?: string;
}) {
  const stroke = tone === "ink" ? "var(--color-ink)" : "var(--color-paper)";
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <g stroke={stroke} strokeWidth="6" strokeLinecap="round" fill="none">
        <path d="M16 14v36M48 14v36M16 14l32 36" />
      </g>
      <g fill={stroke}>
        <circle cx="16" cy="14" r="5.5" />
        <circle cx="16" cy="50" r="5.5" />
        <circle cx="48" cy="14" r="5.5" />
        <circle cx="48" cy="50" r="5.5" />
      </g>
      <circle cx="32" cy="32" r="7.5" fill="var(--color-signal)" stroke={tone === "ink" ? "var(--color-paper)" : "var(--color-ink)"} strokeWidth="3" />
    </svg>
  );
}

export default function Logo({ tone = "ink", className = "" }: { tone?: "ink" | "paper"; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${tone === "ink" ? "text-ink" : "text-paper"} ${className}`}>
      <LogoMark tone={tone} className="size-9 shrink-0" />
      <span className="text-[1.45rem] leading-none tracking-[-0.035em]" style={{ fontStretch: "92%" }}>
        <span className="font-bold">Nerds</span>
        <span className="font-normal">Tech</span>
      </span>
    </span>
  );
}
