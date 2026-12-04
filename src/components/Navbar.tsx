"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/site";
import { SERVICES } from "@/data/content";
import { CLUSTERS, servicesIn } from "@/data/clusters";
import ContactButton from "@/components/contact/ContactButton";

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`relative flex items-center gap-2 rounded-full px-3.5 py-2 text-[15px] font-medium ${
        active ? "text-ink" : "text-muted hover:text-ink"
      }`}
    >
      {active && <span className="size-1.5 rounded-full bg-signal ring-2 ring-signal/30" aria-hidden="true" />}
      {label}
    </Link>
  );
}

function ServicesMenu({ active }: { active: boolean }) {
  return (
    <li className="group relative">
      <Link
        href="/services"
        aria-haspopup="true"
        aria-current={active ? "page" : undefined}
        className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[15px] font-medium ${
          active ? "text-ink" : "text-muted hover:text-ink"
        }`}
      >
        {active && <span className="size-1.5 rounded-full bg-signal ring-2 ring-signal/30" aria-hidden="true" />}
        Services
        <ChevronDown className="size-3.5 transition-transform duration-200 group-hover:rotate-180" />
      </Link>

      <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <div className="w-[760px] max-w-[calc(100vw-2.5rem)] rounded-[var(--radius-card)] border border-line bg-paper p-6">
          <div className="grid grid-cols-4 gap-6">
            {CLUSTERS.map((cluster) => (
              <div key={cluster.id}>
                <p className="flex items-center gap-2 text-sm font-semibold text-steel-deep">
                  <span className="size-2 rounded-full bg-steel" aria-hidden="true" />
                  {cluster.name}
                </p>
                <ul className="mt-3 space-y-1 border-l border-line pl-4">
                  {servicesIn(cluster).map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="block py-1 text-[15px] leading-snug text-ink hover:text-steel-deep"
                      >
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
            <p className="text-sm text-muted">One team runs all {SERVICES.length}. Mix them however you need.</p>
            <Link href="/services" className="link text-sm">
              See every service
            </Link>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  // The menu remembers the page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (next: boolean | ((v: boolean) => boolean)) =>
    setOpenOn((typeof next === "function" ? next(open) : next) ? pathname : null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper">
      <nav aria-label="Main navigation" className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" className="flex shrink-0 items-center" aria-label={`${SITE.name} home`}>
          <Image src="/logo.png" alt={`${SITE.name} logo`} width={168} height={44} className="h-8 w-auto" priority />
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          <ServicesMenu active={isActivePath(pathname, "/services")} />
          {NAV_LINKS.filter((l) => l.href !== "/services").map((link) => (
            <li key={link.href}>
              <NavLink href={link.href} label={link.label} active={isActivePath(pathname, link.href)} />
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <ContactButton className="btn btn-ink !py-3">Start a project</ContactButton>
        </div>

        <button
          className="grid size-11 place-items-center rounded-full border border-line md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-paper md:hidden">
          <div className="wrap py-6">
            <ul className="space-y-1">
              {[{ label: "Home", href: "/" }, ...NAV_LINKS].map((link) => {
                const active = link.href === "/" ? pathname === "/" : isActivePath(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`flex items-center justify-between border-b border-line py-4 text-2xl font-semibold tracking-tight ${
                        active ? "text-ink" : "text-muted"
                      }`}
                    >
                      {link.label}
                      {active && <span className="size-2.5 rounded-full bg-signal" aria-hidden="true" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <ContactButton onClick={() => setOpen(false)} className="btn btn-ink mt-8 w-full">
              Start a project
            </ContactButton>
            <p className="mt-6 text-sm text-muted">
              Or email <a href={`mailto:${SITE.email}`} className="link">{SITE.email}</a>
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
