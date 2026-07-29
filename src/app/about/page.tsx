import type { Metadata } from "next";
import Container from "@/components/Container";
import Eyebrow from "@/components/Eyebrow";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "About",
  description:
    "The Gabriel Group is a talent brand and workforce consultancy. Learn about our mission, values, and the way we work with clients.",
};

const values = [
  {
    title: "Evidence over instinct",
    description:
      "Every recommendation is grounded in employee, candidate, and market research — not a template pulled from the last client.",
  },
  {
    title: "Built to be run, not just launched",
    description:
      "We design for your team's day-to-day reality, so what we build keeps working long after the engagement ends.",
  },
  {
    title: "Candid, always",
    description:
      "If the brand your leadership wants doesn't match the culture your employees describe, we'll tell you before your candidates do.",
  },
  {
    title: "Measured, not just felt",
    description:
      "We define success metrics up front — pipeline, time-to-fill, retention — and report against them, not just deliverables shipped.",
  },
];

const timeline = [
  {
    year: "Foundation",
    title: "Started with a simple observation",
    description:
      "Too many talent brand projects produced beautiful decks that no recruiter ever opened. We set out to build a consultancy that ships things people actually use.",
  },
  {
    year: "Early clients",
    title: "Proved the model across industries",
    description:
      "From SaaS to healthcare to manufacturing, the same approach — listen, define, build, measure — held up across very different hiring challenges.",
  },
  {
    year: "Today",
    title: "A full-service talent brand & workforce partner",
    description:
      "We now support clients across employer branding, recruitment marketing, talent acquisition strategy, executive search, and workforce planning.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy-950 py-24 text-white">
        <Container>
          <Eyebrow light>About Us</Eyebrow>
          <h1 className="mt-6 max-w-3xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">
            We believe hiring is a brand problem before it&apos;s a
            recruiting problem.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
            The Gabriel Group was founded on a simple idea: candidates choose
            employers the same way customers choose brands — based on trust,
            clarity, and proof. We help People, Talent, and HR leaders build
            that trust deliberately, instead of leaving it to chance.
          </p>
        </Container>
      </section>

      <section className="py-24">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Our Mission</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-navy-950">
              Give every organization the talent brand its culture deserves.
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-navy-600">
            Most companies have a real, differentiated culture and a talent
            brand that doesn&apos;t reflect it. That gap costs them
            candidates, offer acceptances, and retention. Our mission is to
            close it — through research-backed strategy and work that gets
            implemented, not shelved.
          </p>
        </Container>
      </section>

      <section className="bg-[#f7f5f0] py-24">
        <Container>
          <Eyebrow>What We Believe</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-serif text-3xl font-semibold text-navy-950 sm:text-4xl">
            The principles behind every engagement.
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl bg-white p-8 shadow-sm shadow-navy-950/5"
              >
                <h3 className="font-serif text-xl font-semibold text-navy-950">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <Eyebrow>Our Story</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-serif text-3xl font-semibold text-navy-950 sm:text-4xl">
            How we got here.
          </h2>

          <div className="mt-14 space-y-10 border-l border-navy-950/10 pl-8">
            {timeline.map((item) => (
              <div key={item.title} className="relative">
                <span className="absolute -left-[2.35rem] top-1.5 h-3 w-3 rounded-full bg-gold-400" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                  {item.year}
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-navy-950">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-navy-950 py-24 text-white">
        <Container className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl font-semibold sm:text-4xl">
              Curious if we&apos;re the right fit?
            </h2>
            <p className="mt-4 text-white/70">
              Tell us about your team and what&apos;s not working. We&apos;ll
              let you know honestly if we can help.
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
