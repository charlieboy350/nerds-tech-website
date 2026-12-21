"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

/** If a page takes longer than this to arrive, stop holding the old one. */
const MAX_WAIT = 1200;

/** The internal page a click is heading to, or null if we should not step in. */
function destinationOf(e: MouseEvent): URL | null {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
  const link = e.target instanceof Element ? e.target.closest("a") : null;
  const href = link?.getAttribute("href");
  if (!link || !href) return null;
  const target = link.getAttribute("target");
  if ((target && target !== "_self") || link.hasAttribute("download")) return null;
  const url = new URL(href, location.href);
  if (url.origin !== location.origin || url.pathname === location.pathname) return null;
  // Files such as feed.xml and llms.txt are not pages.
  if (/\.[a-z0-9]+$/i.test(url.pathname)) return null;
  return url;
}

/**
 * Moves between pages through the brand lattice: nodes and edges spread over
 * the old page and open onto the new one (styles in globals.css). Browsers
 * without view transitions, and people who prefer less motion, get the
 * normal instant navigation. So do the browser's own back and forward.
 */
export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const arrived = useRef<(() => void) | null>(null);

  useLayoutEffect(() => {
    arrived.current?.();
    arrived.current = null;
  }, [pathname]);

  useEffect(() => {
    if (typeof document.startViewTransition !== "function") return;
    const root = document.documentElement;
    let latest: ViewTransition | null = null;

    const onClick = (e: MouseEvent) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const url = destinationOf(e);
      if (!url) return;
      // Next's <Link> leaves the navigation to us once this is prevented.
      e.preventDefault();
      arrived.current?.();
      root.classList.add("is-changing-page");
      const transition = document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            arrived.current = resolve;
            setTimeout(resolve, MAX_WAIT);
            router.push(url.pathname + url.search + url.hash);
          })
      );
      latest = transition;
      // Rejects when the browser skips the animation, such as in a hidden tab.
      transition.ready.catch(() => {});
      transition.finished.finally(() => {
        if (latest === transition) root.classList.remove("is-changing-page");
      });
    };

    // On window, so it runs before React's own click handling.
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [router]);

  return null;
}
