import type { Metadata } from "next";
import Link from "next/link";
import Unplugged404 from "@/components/not-found/LazyUnplugged404";
import { NAV_LINKS } from "@/site";

export const metadata: Metadata = {
  title: "Page not found",
  description: "There is no page at this address.",
  // The root layout's canonical points at the homepage; a missing page has none.
  alternates: { canonical: null },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="overflow-x-clip border-b border-ink-line bg-deep pt-28 pb-16 text-paper sm:pt-32 sm:pb-20" aria-label="Page not found">
      <div className="wrap">
        <div className="mx-auto max-w-[60rem]">
          <Unplugged404 />
        </div>
        <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:items-end lg:gap-x-16">
          <div className="lg:col-span-7">
            <h1 className="t-h2 text-balance">This page isn&rsquo;t connected to anything.</h1>
            <p className="t-lede mt-4 max-w-xl text-on-ink">
              The link may be old, or the address may have a typo. Plug the cable back in if you like, then pick up
              from somewhere that works.
            </p>
          </div>
          <div className="lg:col-span-5">
            <Link href="/" className="btn btn-signal w-full sm:w-auto">
              <span className="dot" aria-hidden="true" />
              Go to the homepage
            </Link>
            <nav aria-label="Other pages" className="mt-6">
              <ul className="flex flex-wrap gap-x-6 gap-y-3">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link link-dark">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
