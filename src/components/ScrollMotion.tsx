"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * The site's scroll animations, in one place. GSAP is loaded after the page
 * is ready, and only things still below the screen are animated, so nothing
 * already visible ever flickers. Components opt in with data-motion:
 *
 *   cover  a picture that opens up as it arrives
 *   wire   a line that draws itself from the left
 *   node   a circle that pops into place
 *
 * Section headings (.t-h2) rise line by line without any markup. People who
 * prefer reduced motion get the finished page.
 */
export default function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let undo = () => {};

    const start = async () => {
      const [{ gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("gsap/SplitText"),
        document.fonts.ready,
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger, SplitText);

      /** Rendered, and not yet scrolled into view. */
      const waiting = (selector: string) =>
        gsap.utils
          .toArray<HTMLElement>(selector)
          .filter((el) => el.getClientRects().length > 0 && el.getBoundingClientRect().top > window.innerHeight);

      const context = gsap.context(() => {
        waiting("main h2.t-h2, footer .t-h2")
          // Splitting is only safe where the heading is plain text.
          .filter((el) => el.childElementCount === 0)
          .forEach((el) => {
            const split = SplitText.create(el, { type: "lines", mask: "lines" });
            gsap.from(split.lines, {
              yPercent: 105,
              duration: 0.9,
              ease: "power3.out",
              stagger: 0.1,
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
              onComplete: () => split.revert(),
            });
          });

        waiting('[data-motion="cover"]').forEach((el) => {
          const scrollTrigger = { trigger: el, start: "top 86%", once: true };
          gsap.from(el, {
            clipPath: "inset(14% 9% 14% 9% round 1.25rem)",
            duration: 1.1,
            ease: "power3.out",
            clearProps: "clipPath",
            scrollTrigger,
          });
          if (el.firstElementChild) {
            gsap.from(el.firstElementChild, {
              scale: 1.14,
              duration: 1.4,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger,
            });
          }
        });

        waiting('[data-motion="wire"]').forEach((el) => {
          gsap.from(el, {
            scaleX: 0,
            transformOrigin: "0 50%",
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 85%", end: "top 50%", scrub: 0.5 },
          });
        });

        const nodes = waiting('[data-motion="node"]');
        if (nodes.length > 0) {
          gsap.set(nodes, { scale: 0 });
          ScrollTrigger.batch(nodes, {
            start: "top 85%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, { scale: 1, duration: 0.6, ease: "back.out(2.2)", stagger: 0.14, clearProps: "transform" }),
          });
        }
      });
      undo = () => context.revert();
    };

    const begin = () => void start().catch(() => {});
    const idle = typeof window.requestIdleCallback === "function";
    const handle = idle ? window.requestIdleCallback(begin, { timeout: 1200 }) : window.setTimeout(begin, 200);
    return () => {
      cancelled = true;
      if (idle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
      undo();
    };
  }, [pathname]);

  return null;
}
