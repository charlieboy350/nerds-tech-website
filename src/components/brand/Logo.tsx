import Image from "next/image";

/**
 * The original NerdsTech logo (lattice "N" plus NERDSTECH wordmark),
 * recoloured to the brand palette (new file names, so cached copies of the old
 * colours are never served):
 * - tone "ink", for light backgrounds: ink to deep blue
 * - tone "paper", for dark backgrounds: sky to paper
 */

const WORDMARK = { ink: "/brand/logo-sky.png", paper: "/brand/logo-dark-sky.png", width: 1477, height: 315 };
const MARK = { ink: "/brand/mark-sky.png", paper: "/brand/mark-dark-sky.png", width: 300, height: 315 };

type Tone = "ink" | "paper";

export function LogoMark({
  className = "",
  tone = "ink",
  title,
}: {
  className?: string;
  tone?: Tone;
  title?: string;
}) {
  return (
    <Image
      src={MARK[tone]}
      width={MARK.width}
      height={MARK.height}
      alt={title ?? ""}
      aria-hidden={title ? undefined : true}
      className={`object-contain ${className}`}
    />
  );
}

export default function Logo({
  tone = "ink",
  className = "h-8 w-auto sm:h-9",
  priority = false,
}: {
  tone?: Tone;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={WORDMARK[tone]}
      width={WORDMARK.width}
      height={WORDMARK.height}
      alt="NerdsTech"
      priority={priority}
      className={className}
    />
  );
}
