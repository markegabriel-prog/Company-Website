import type { Metadata } from "next";
import Container from "@/components/Container";
import Eyebrow from "@/components/Eyebrow";
import Button from "@/components/Button";
import { caseStudies } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Case studies from The Gabriel Group's work in employer branding, talent acquisition strategy, executive search, and workforce consulting.",
};

export default function OurWorkPage() {
  return (
    <>
      <section className="bg-navy-950 py-24 text-white">
        <Container>
          <Eyebrow light>Our Work</Eyebrow>
          <h1 className="mt-6 max-w-3xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">
            Representative engagements across industries.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
            Client details below are presented at the level our engagement
            agreements allow. Ask us for references specific to your
            industry during an inquiry.
          </p>
        </Container>
      </section>

      <section className="py-24">
        <Container className="space-y-16">
          {caseStudies.map((study) => (
            <article
              key={study.slug}
              id={study.slug}
              className="scroll-mt-28 grid gap-10 rounded-3xl border border-navy-950/10 p-8 sm:p-12 lg:grid-cols-[1fr_1.2fr]"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                  {study.industry} &middot; {study.service}
                </p>
                <h2 className="mt-3 font-serif text-2xl font-semibold text-navy-950 sm:text-3xl">
                  {study.client}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-navy-600">
                  {study.challenge}
                </p>

                <div className="mt-8 grid grid-cols-3 gap-4 border-t border-navy-950/10 pt-6">
                  {study.results.map((result) => (
                    <div key={result.label}>
                      <p className="font-serif text-2xl font-semibold text-gold-600">
                        {result.stat}
                      </p>
                      <p className="mt-1 text-xs leading-snug text-navy-500">
                        {result.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-[#f7f5f0] p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-500">
                  Our Approach
                </p>
                <ul className="mt-4 space-y-3">
                  {study.approach.map((item) => (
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
            </article>
          ))}
        </Container>
      </section>

      <section className="bg-navy-950 py-24 text-white">
        <Container className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl font-semibold sm:text-4xl">
              Want results like these?
            </h2>
            <p className="mt-4 text-white/70">
              Tell us about your hiring challenge and we&apos;ll tell you how
              we&apos;d approach it.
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
