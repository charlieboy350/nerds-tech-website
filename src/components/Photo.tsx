import Image from "next/image";
import { creditUrl, type Photo as PhotoData } from "@/data/photos";

/**
 * A cropped photo that fills its box. Give the wrapper its size or aspect
 * ratio through `className`. With `credit`, the photographer is named under it.
 */
export default function Photo({
  photo,
  className = "",
  sizes = "100vw",
  priority = false,
  credit = false,
  rounded = true,
}: {
  photo: PhotoData;
  className?: string;
  sizes?: string;
  priority?: boolean;
  credit?: boolean;
  rounded?: boolean;
}) {
  const img = (
    <div data-motion="cover" className={`relative overflow-hidden bg-mist ${rounded ? "rounded-[var(--radius-card)]" : ""} ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={{ objectPosition: photo.focus ?? "50% 50%" }}
      />
    </div>
  );
  if (!credit) return img;
  return (
    <figure>
      {img}
      <figcaption className="mt-3 text-sm text-muted">
        Photo by{" "}
        <a href={creditUrl(photo.credit.handle)} className="underline decoration-line underline-offset-2 hover:text-ink" rel="noopener">
          {photo.credit.name}
        </a>{" "}
        on Unsplash
      </figcaption>
    </figure>
  );
}
