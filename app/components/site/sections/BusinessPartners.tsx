import Image from "next/image";
import { Check } from "lucide-react";
import Container from "../../layout/Container";
import Section from "../../layout/Section";
import SectionHeading from "../blocks/SectionHeading";
import Card from "../../ui/Card";
import { businessPartners } from "../../../content/partners";

// Business partners: clients whose whole IT we build and run. Server-rendered, no client JavaScript.
export default function BusinessPartners() {
  return (
    <Section id="partners" tone="surface1" labelledBy="partners-heading" className="scroll-mt-20">
      <Container>
        <SectionHeading
          id="partners-heading"
          eyebrow="New · Business partners"
          title="Their full IT partner, not just a vendor."
          lead="For some clients we are the whole technology team: we build their systems, keep them running and add what the business needs next."
        />

        {businessPartners.map((partner) => (
          <article key={partner.id} aria-labelledby={`partner-${partner.id}`} className="mt-14 rounded-card border border-line bg-canvas p-6 shadow-raised md:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-4">
                <Image
                  src={partner.logo.src}
                  alt={partner.logo.alt}
                  width={partner.logo.width}
                  height={partner.logo.height}
                  className="h-20 w-auto"
                />
              </div>
              <div className="lg:col-span-8">
                <h3 id={`partner-${partner.id}`} className="type-h3 text-fg-primary">
                  {partner.name}
                  <span className="type-small ml-3 font-normal text-fg-secondary">{partner.location}</span>
                </h3>
                <p className="type-body mt-3 text-fg-secondary">{partner.summary}</p>
                <a
                  href={partner.url}
                  target="_blank"
                  rel="noopener"
                  className="mt-4 inline-flex min-h-11 items-center gap-1.5 type-small font-semibold text-deep-blue hover:text-indigo hover:underline"
                >
                  Visit {partner.urlLabel} ↗
                </a>
              </div>
            </div>

            <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {partner.systems.map((system) => (
                <li key={system.title} className="flex">
                  <Card kind="service" as="div" className="w-full">
                    <h4 className="type-h4 text-fg-primary">{system.title}</h4>
                    <p className="type-small mt-2 text-fg-secondary">{system.body}</p>
                    <ul className="mt-4 space-y-2">
                      {system.items.map((item) => (
                        <li key={item} className="flex gap-2 type-small text-fg-primary">
                          <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-purple" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </Container>
    </Section>
  );
}
