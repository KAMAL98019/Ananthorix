import Button from "../../ui/Button";
import Container from "../../layout/Container";
import Eyebrow from "../../ui/Eyebrow";
import OrbitPoster from "./OrbitPoster";
import Link from "next/link";
import Magnetic from "../../motion/Magnetic";

// Hero variants for homepage and template pages.
// "home": headline, outcomes line, two CTAs, Infinity Orbit slot.
// "page": headline and lead only, for service, agent, project and market pages.
export type HeroVariant = "home" | "page";

export default function PageHero({
  variant = "page",
  eyebrow,
  headline,
  lead,
  outcomes,
  primary,
  secondary,
  children,
  announcement,
}: {
  variant?: HeroVariant;
  eyebrow?: string;
  headline: string;
  lead?: string;
  outcomes?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  children?: React.ReactNode;
  // Optional news pill shown above the eyebrow, linking to the story on the page.
  announcement?: { badge: string; text: string; href: string };
}) {
  const isHome = variant === "home";
  return (
    <section
      aria-labelledby="hero-heading"
      className={`relative overflow-hidden bg-canvas ${isHome ? "pt-4" : "pt-12"} pb-20 md:pt-16 md:pb-24 lg:pt-20 lg:pb-32`}
    >
      {/* Soft depth: light, not dark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(ellipse_at_top,rgb(91_63_209/0.08),transparent_70%)]"
      />
      <Container className="relative">
        <div className={isHome ? "grid items-center gap-8 lg:grid-cols-12 lg:gap-6" : "max-w-4xl"}>
          <div className={isHome ? "lg:col-span-7" : undefined}>
            {announcement && (
              <Link
                href={announcement.href}
                className="group mb-6 inline-flex min-h-11 max-w-full items-center gap-3 rounded-chip border border-gold/60 bg-gold/10 py-1.5 pl-1.5 pr-4 text-small font-semibold text-fg-primary shadow-raised transition-colors hover:border-gold hover:bg-gold/20"
              >
                <span className="relative inline-flex shrink-0 items-center gap-1.5 rounded-chip bg-deep-blue px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-starlight">
                  <span aria-hidden="true" className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold opacity-75 motion-reduce:animate-none" />
                    <span className="relative inline-flex size-2 rounded-full bg-gold" />
                  </span>
                  {announcement.badge}
                </span>
                <span className="min-w-0">{announcement.text}</span>
                <span aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-0.5">→</span>
              </Link>
            )}
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <h1 id="hero-heading" className={`${isHome ? "type-display" : "type-h1"} mt-5 text-fg-primary`}>
              {headline}
            </h1>
            {lead && <p className="type-lead mt-6 max-w-2xl">{lead}</p>}
            {outcomes && (
              <p className="mt-6 text-base font-semibold text-indigo md:text-lg" data-testid="hero-outcomes">
                {outcomes}
              </p>
            )}
            {(primary || secondary) && (
              <div className="mt-10 flex flex-wrap items-center gap-3">
                {primary && (
                  <Magnetic>
                    <Button variant="primary" href={primary.href}>
                      {primary.label}
                    </Button>
                  </Magnetic>
                )}
                {secondary && (
                  <Button variant="secondary" href={secondary.href}>
                    {secondary.label}
                  </Button>
                )}
              </div>
            )}
            {children}
          </div>
          {isHome && (
            // On small screens the visual comes first, above the headline. Side padding keeps the outer labels inside.
            <div className="order-first flex justify-center px-2 sm:px-0 lg:order-none lg:col-span-5 lg:justify-end">
              <OrbitPoster />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
