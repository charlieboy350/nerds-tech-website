"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Hides the footer's closing call to action on pages that already end with a form. */
export default function FooterCta({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/" || pathname === "/contact") return null;
  return <>{children}</>;
}
