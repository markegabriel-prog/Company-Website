import type { Metadata } from "next";
import Container from "@/components/Container";
import Eyebrow from "@/components/Eyebrow";
import Button from "@/components/Button";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Employer branding, recruitment marketing, talent acquisition strategy, executive search, workforce consulting, and culture & belonging services from The Gabriel Group.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-navy-950 py-24 text-white">
        <Container>
          <Eyebrow light>Services</Eyebrow>
          <h1 className="mt-6 max-w-3xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">
            Every discipline it takes to attract, hire, and keep great
            people.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
            Engage us for a single project or a long-term partnership across
            your talent brand and workforce strategy. Each service below can
            stand alone or work together as one program.
          </p>
        </Container>
      </section>

      <section className="py-24">
        <Container className="space-y-20">
          {services.map((service, index) => (
            <div
              key={service.slug}
              id={service.slug}
              className="scroll-mt-28 grid gap-10 border-b border-navy-950/10 pb-20 last:border-b-0 last:pb-0 lg:grid-cols-[auto_1fr] lg:gap-16"
            >
              <span className="font-serif text-5xl font-semibold text-gold-200">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="grid gap-8 lg:grid-cols-2">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-navy-950 sm:text-3xl">
                    {service.name}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-navy-600">
                    {service.description}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#f7f5f0] p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-500">
                    What&apos;s included
                  </p>
                  <ul className="mt-4 space-y-3">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-navy-700"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </Container>
      </section>

      <section className="bg-navy-950 py-24 text-white">
        <Container className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl font-semibold sm:text-4xl">
              Not sure which service you need?
            </h2>
            <p className="mt-4 text-white/70">
              Most engagements start with a conversation, not a proposal.
              Tell us what&apos;s going on and we&apos;ll point you in the
              right direction.
            </p>
          </div>
          <Button href="/talent-brand-inquiry" variant="primary">
            Start an Inquiry
          </Button>
        </Container>
      </section>
    </>
  );
}
