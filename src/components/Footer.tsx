import Link from "next/link";
import { XIcon, InstagramIcon, LinkedInIcon, DribbbleIcon } from "@/components/SocialIcons";
import CopyrightYear from "@/components/CopyrightYear";
import Logo, { LogoMark } from "@/components/brand/Logo";
import { NAV_LINKS, SITE } from "@/site";
import { CLUSTERS, servicesIn } from "@/data/clusters";
import ContactButton from "@/components/contact/ContactButton";
import FooterCta from "@/components/FooterCta";

const SOCIAL_ICONS = [
  { label: "X (Twitter)", href: SITE.socials.x, Icon: XIcon },
  { label: "Instagram", href: SITE.socials.instagram, Icon: InstagramIcon },
  { label: "LinkedIn", href: SITE.socials.linkedin, Icon: LinkedInIcon },
  { label: "Dribbble", href: SITE.socials.dribbble, Icon: DribbbleIcon },
];

export default function Footer() {
  return (
    <footer className="-mt-px bg-deep text-paper">
      <div className="wrap">
        <FooterCta>
        <div className="grid gap-10 pt-20 pb-16 sm:pt-24 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="flex items-start gap-6">
            <LogoMark tone="paper" className="hidden size-20 shrink-0 sm:block" />
            <div>
              <p className="t-h2 max-w-2xl">Got a project in mind? Tell us where you want to go.</p>
              <p className="mt-4 text-on-ink">
                Reply within 24 hours, with a fixed quote. Or write to{" "}
                <a href={`mailto:${SITE.email}`} className="link link-dark">
                  {SITE.email}
                </a>
              </p>
            </div>
          </div>
          <ContactButton className="btn btn-signal w-full sm:w-auto">
            <span className="dot" aria-hidden="true" />
            Start a project
          </ContactButton>
        </div>
        </FooterCta>

        <div className="grid gap-12 border-t border-ink-line py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_repeat(4,1fr)]">
          <div>
            <Logo tone="paper" />
            <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-on-ink">
              AI, design and engineering in one studio. One team, no handoffs.
            </p>
            <address className="mt-6 space-y-1 text-[15px] not-italic text-on-ink">
              <a href={`tel:${SITE.phone.replace(/[^+\d]/g, "")}`} className="block hover:text-paper">
                {SITE.phone}
              </a>
              <span className="block">{SITE.address}</span>
            </address>
            <div className="mt-6 flex gap-2">
              {SOCIAL_ICONS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full border border-ink-line text-on-ink hover:border-signal hover:text-paper"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {CLUSTERS.slice(0, 3).map((cluster) => (
            <nav key={cluster.id} aria-label={`${cluster.name} services`}>
              <p className="flex items-center gap-2 text-sm font-semibold text-signal">
                <span className="size-1.5 rounded-full bg-signal" aria-hidden="true" />
                {cluster.name}
              </p>
              <ul className="mt-4 space-y-2.5">
                {servicesIn(cluster).map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="text-[15px] text-on-ink hover:text-paper">
                      {s.title}
                    </Link>
                  </li>
                ))}
                {cluster.hub && (
                  <li>
                    <Link href={cluster.hub.href} className="text-[15px] font-semibold text-signal hover:text-paper">
                      {cluster.hub.label}
                    </Link>
                  </li>
                )}
              </ul>
            </nav>
          ))}

          <div className="space-y-10">
            <nav aria-label={`${CLUSTERS[3].name} services`}>
              <p className="flex items-center gap-2 text-sm font-semibold text-signal">
                <span className="size-1.5 rounded-full bg-signal" aria-hidden="true" />
                {CLUSTERS[3].name}
              </p>
              <ul className="mt-4 space-y-2.5">
                {servicesIn(CLUSTERS[3]).map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="text-[15px] text-on-ink hover:text-paper">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Studio">
              <p className="text-sm font-semibold text-paper">Studio</p>
              <ul className="mt-4 space-y-2.5">
                {NAV_LINKS.filter((l) => l.href !== "/services").map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-[15px] text-on-ink hover:text-paper">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-ink-line py-6 text-sm text-on-ink sm:flex-row sm:justify-between">
          <p>
            © <CopyrightYear /> {SITE.name}. All rights reserved.
          </p>
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy" className="hover:text-paper">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-paper">
              Terms
            </Link>
            <span>Murrysville, Pennsylvania. Working with clients worldwide.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
