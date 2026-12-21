"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/site";
import { SERVICES } from "@/data/content";
import { CLUSTERS, clusterOf, servicesIn } from "@/data/clusters";
import { servicePhoto } from "@/data/photos";
import Photo from "@/components/Photo";
import ContactButton from "@/components/contact/ContactButton";
import Logo from "@/components/brand/Logo";

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`flex items-center rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors duration-200 ${
        active ? "text-ink" : "text-muted hover:text-ink"
      }`}
    >
      {label}
    </Link>
  );
}

/**
 * One indicator for the whole bar: an edge of the brand lattice that runs along
 * the header's bottom rule, with a node at its centre. It rests under the current
 * page and glides to whichever item is pointed at or focused, so labels never move.
 */
function NavTrace({
  list,
  hovered,
  pathname,
}: {
  list: React.RefObject<HTMLUListElement | null>;
  hovered: HTMLElement | null;
  pathname: string;
}) {
  const [box, setBox] = useState<{ x: number; w: number } | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const ul = list.current;
    if (!ul) return;
    const measure = () => {
      const target = hovered ?? ul.querySelector<HTMLElement>("[data-nav-item][data-active]");
      const link = target?.querySelector<HTMLElement>("a");
      if (!link) return setBox((b) => (b ? { ...b, w: 0 } : null));
      // Positioned against the fixed header, so the full-width services menu keeps its own frame.
      const header = ul.closest("header");
      if (!header) return;
      const r = link.getBoundingClientRect();
      const inset = 14;
      setBox({
        x: r.left - header.getBoundingClientRect().left + inset,
        w: Math.max(r.width - inset * 2, 12),
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(ul);
    const header = ul.closest("header");
    if (header) ro.observe(header);
    return () => ro.disconnect();
  }, [list, hovered, pathname]);

  // Let the first position land without sliding in from the left edge.
  useEffect(() => {
    if (box && !ready) requestAnimationFrame(() => setReady(true));
  }, [box, ready]);

  if (!box) return null;
  const visible = box.w > 0;

  return (
    <li
      aria-hidden="true"
      className={`nav-trace pointer-events-none absolute bottom-0 left-0 h-0 ${ready ? "is-ready" : ""} ${
        visible ? "opacity-100" : "opacity-0"
      } ${hovered ? "is-probing" : ""}`}
      style={{ transform: `translateX(${box.x}px)`, width: visible ? box.w : 0 }}
    >
      <span className="nav-trace-edge" />
      <span className="nav-trace-node" />
    </li>
  );
}

function ServicesMenu({
  active,
  open,
  onOpen,
  onClose,
  current,
}: {
  active: boolean;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  current?: string;
}) {
  const [preview, setPreview] = useState(current ?? SERVICES[0].slug);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shown = SERVICES.find((s) => s.slug === preview) ?? SERVICES[0];
  const shownCluster = clusterOf(shown.slug);
  const photo = servicePhoto(shown.slug);

  const enter = () => {
    if (timer.current) clearTimeout(timer.current);
    onOpen();
  };
  const leave = () => {
    timer.current = setTimeout(onClose, 140);
  };

  return (
    <li
      data-nav-item
      data-active={active || undefined}
      className="flex items-center"
      onMouseEnter={enter}
      onMouseLeave={leave}
      onFocus={enter}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          onClose();
          (e.currentTarget.querySelector("a") as HTMLAnchorElement | null)?.focus();
        }
      }}
    >
      <Link
        href="/services"
        aria-expanded={open}
        aria-controls="services-menu"
        aria-current={active ? "page" : undefined}
        className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors duration-200 ${
          active || open ? "text-ink" : "text-muted hover:text-ink"
        }`}
      >
        Services
        <ChevronDown className={`size-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </Link>

      {/* Dim the page behind the open menu; moving onto it closes the menu. */}
      <div
        aria-hidden="true"
        onMouseEnter={onClose}
        className={`fixed inset-x-0 top-[4.5rem] bottom-0 -z-10 bg-deep/25 transition-opacity duration-200 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <div
        id="services-menu"
        className={`absolute inset-x-0 top-full border-y border-line bg-paper transition-opacity duration-150 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="wrap grid grid-cols-12 gap-10 py-10">
          <div className="col-span-9 grid grid-cols-4 gap-x-8">
            {CLUSTERS.map((cluster) => (
              <div key={cluster.id}>
                <Link href={`/services#${cluster.id}`} className="group/c flex items-center gap-2 font-semibold text-steel-deep">
                  <span className="size-2 rounded-full bg-steel" aria-hidden="true" />
                  <span className="group-hover/c:underline group-hover/c:underline-offset-4">{cluster.name}</span>
                </Link>
                <p className="mt-1.5 min-h-[2.6rem] text-sm leading-snug text-muted">{cluster.line}</p>
                <ul className="mt-4 space-y-1">
                  {servicesIn(cluster).map((s) => {
                    const thumb = servicePhoto(s.slug);
                    const isShown = s.slug === shown.slug;
                    return (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          onMouseEnter={() => setPreview(s.slug)}
                          onFocus={() => setPreview(s.slug)}
                          className={`-mx-2 flex items-center gap-3 rounded-xl p-2 ${isShown ? "bg-mist" : "hover:bg-mist"}`}
                        >
                          <span className="relative size-11 shrink-0 overflow-hidden rounded-lg bg-mist">
                            {thumb && (
                              <Image
                                src={thumb.src}
                                alt=""
                                fill
                                sizes="44px"
                                className="object-cover"
                                style={{ objectPosition: thumb.focus }}
                              />
                            )}
                          </span>
                          <span className="text-[15px] font-medium leading-snug text-ink">{s.title}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                {cluster.hub && (
                  <Link href={cluster.hub.href} className="mt-3 inline-block text-sm font-semibold text-steel-deep hover:underline hover:underline-offset-4">
                    {cluster.hub.label}
                  </Link>
                )}
              </div>
            ))}
          </div>

          <Link href={`/services/${shown.slug}`} className="group col-span-3 block" tabIndex={-1} aria-hidden="true">
            {photo && <Photo photo={photo} className="aspect-[4/3]" sizes="320px" />}
            {shownCluster && <p className="mt-4 text-sm font-semibold text-steel-deep">{shownCluster.name}</p>}
            <p className="mt-1 text-lg font-semibold leading-snug tracking-tight">{shown.title}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{shown.short}</p>
            <span className="link mt-3 inline-block text-sm">Explore {shown.title}</span>
          </Link>
        </div>

        <div className="border-t border-line bg-mist/60">
          <div className="wrap flex items-center justify-between gap-6 py-4">
            <p className="text-sm text-muted">One team runs all {SERVICES.length}. Mix them however you need, on one fixed quote.</p>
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
  // Same for the desktop services menu: a navigation closes it.
  const [megaOn, setMegaOn] = useState<string | null>(null);
  const megaOpen = megaOn === pathname;
  const currentService = pathname.startsWith("/services/") ? pathname.split("/")[2] : undefined;
  const listRef = useRef<HTMLUListElement>(null);
  const [hovered, setHovered] = useState<HTMLElement | null>(null);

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
          <Logo priority />
        </Link>

        <ul
          ref={listRef}
          onMouseOver={(e) => {
            const item = (e.target as HTMLElement).closest("[data-nav-item]");
            if (item) setHovered(item as HTMLElement);
          }}
          onMouseLeave={() => setHovered(null)}
          onFocus={(e) => {
            const item = (e.target as HTMLElement).closest("[data-nav-item]");
            if (item) setHovered(item as HTMLElement);
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHovered(null);
          }}
          className="hidden items-stretch gap-1 self-stretch md:flex"
        >
          <ServicesMenu
            active={isActivePath(pathname, "/services")}
            open={megaOpen}
            onOpen={() => setMegaOn(pathname)}
            onClose={() => setMegaOn(null)}
            current={currentService}
          />
          {NAV_LINKS.filter((l) => l.href !== "/services").map((link) => (
            <li
              key={link.href}
              data-nav-item
              data-active={isActivePath(pathname, link.href) || undefined}
              className="flex items-center"
            >
              <NavLink href={link.href} label={link.label} active={isActivePath(pathname, link.href)} />
            </li>
          ))}
          <NavTrace list={listRef} hovered={hovered} pathname={pathname} />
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
