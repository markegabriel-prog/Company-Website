import Link from "next/link";
import Container from "@/components/Container";
import Eyebrow from "@/components/Eyebrow";
import Button from "@/components/Button";
import { services, caseStudies } from "@/lib/content";

const stats = [
  { value: "60+", label: "talent brand & hiring engagements led" },
  { value: "18", label: "industries served" },
  { value: "4.8x", label: "avg. lift in qualified applicant flow" },
];

const process = [
  {
    step: "01",
    title: "Listen",
    description:
      "We start with your employees, candidates, and leaders — not a template — to understand what's actually true about working there.",
  },
  {
    step: "02",
    title: "Define",
    description:
      "We shape that insight into a talent brand, hiring strategy, or workforce plan built around your business goals.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "We ship the campaigns, careers site, hiring processes, and tools your team needs to run it every day.",
  },
  {
    step: "04",
    title: "Measure",
    description:
      "We track what matters — pipeline, time-to-fill, retention — and keep refining after launch.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="bg-grain pointer-events-none absolute inset-0 opacity-40" />
        <Container className="relative py-28 sm:py-36">
          <div className="max-w-3xl">
            <Eyebrow light>Talent Brand &amp; Workforce Consulting</Eyebrow>
            <h1 className="mt-6 font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
              Build a talent brand that wins the people who move your
              business forward.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
              The Gabriel Group partners with growing organizations to design
              employer brands, recruitment strategies, and workforce
              programs — grounded in research, built for how hiring actually
              works.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/talent-brand-inquiry" variant="primary">
                Start an Inquiry
              </Button>
              <Button href="/our-work" variant="ghost">
                See Our Work
              </Button>
            </div>
          </div>

          <dl className="mt-20 grid max-w-2xl grid-cols-1 gap-8 border-t border-white/10 pt-10 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-serif text-3xl font-semibold text-gold-300">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-sm text-white/60">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow>What We Do</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-navy-950 sm:text-4xl">
              Six disciplines, one goal: the right people, ready to join.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services#${service.slug}`}
                className="group flex flex-col rounded-2xl border border-navy-950/10 p-7 transition-colors hover:border-gold-400 hover:bg-navy-950/[0.02]"
              >
                <h3 className="font-serif text-xl font-semibold text-navy-950">
                  {service.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-600">
                  {service.summary}
                </p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-gold-600 group-hover:text-gold-500">
                  Learn more
                  <span aria-hidden="true">&rarr;</span>
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#f7f5f0] py-24">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow>How We Work</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-navy-950 sm:text-4xl">
              A grounded process, not a stack of frameworks.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((item) => (
              <div key={item.step}>
                <span className="font-serif text-4xl font-semibold text-gold-400">
                  {item.step}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-navy-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <Eyebrow>Our Work</Eyebrow>
              <h2 className="mt-4 font-serif text-3xl font-semibold text-navy-950 sm:text-4xl">
                Results our clients can point to.
              </h2>
            </div>
            <Link
              href="/our-work"
              className="text-sm font-semibold text-gold-600 hover:text-gold-500"
            >
              View all work &rarr;
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {caseStudies.slice(0, 2).map((study) => (
              <Link
                key={study.slug}
                href={`/our-work#${study.slug}`}
                className="group rounded-2xl border border-navy-950/10 p-8 transition-colors hover:border-gold-400"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-500">
                  {study.industry}
                </p>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-navy-950">
                  {study.client}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-600">
                  {study.challenge}
                </p>
                <div className="mt-6 flex flex-wrap gap-8 border-t border-navy-950/10 pt-6">
                  {study.results.slice(0, 2).map((result) => (
                    <div key={result.label}>
                      <p className="font-serif text-2xl font-semibold text-gold-600">
                        {result.stat}
                      </p>
                      <p className="text-xs text-navy-500">{result.label}</p>
                    </div>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-navy-950 py-24 text-white">
        <Container className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl font-semibold sm:text-4xl">
              Ready to talk about your talent brand?
            </h2>
            <p className="mt-4 text-white/70">
              Tell us where you&apos;re headed and where hiring is holding
              you back. We&apos;ll follow up within two business days.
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
