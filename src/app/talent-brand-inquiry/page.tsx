import type { Metadata } from "next";
import Container from "@/components/Container";
import Eyebrow from "@/components/Eyebrow";
import InquiryForm from "./InquiryForm";

export const metadata: Metadata = {
  title: "Talent Brand Inquiry",
  description:
    "Start a talent brand inquiry with The Gabriel Group. Tell us about your hiring challenges and we'll follow up within two business days.",
};

const expectations = [
  {
    title: "A reply within two business days",
    description:
      "A member of our team will respond personally — no automated sales sequence.",
  },
  {
    title: "A conversation, not a pitch",
    description:
      "We'll ask questions to understand your goals before recommending an approach.",
  },
  {
    title: "An honest fit assessment",
    description:
      "If we're not the right partner for what you need, we'll tell you and point you elsewhere.",
  },
];

export default function TalentBrandInquiryPage() {
  return (
    <>
      <section className="bg-navy-950 py-24 text-white">
        <Container>
          <Eyebrow light>Talent Brand Inquiry</Eyebrow>
          <h1 className="mt-6 max-w-3xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">
            Let&apos;s talk about the people you&apos;re trying to reach.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
            Share a few details about your organization and what&apos;s
            prompting this inquiry. We&apos;ll follow up to schedule an
            initial conversation.
          </p>
        </Container>
      </section>

      <section className="py-24">
        <Container className="grid gap-16 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-navy-950">
              What happens next
            </h2>
            <ul className="mt-8 space-y-8">
              {expectations.map((item) => (
                <li key={item.title}>
                  <p className="font-semibold text-navy-950">{item.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-navy-600">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-12 rounded-2xl bg-[#f7f5f0] p-6">
              <p className="text-sm font-semibold text-navy-950">
                Prefer email?
              </p>
              <a
                href="mailto:hello@thegabrielgroup.com"
                className="mt-1.5 inline-block text-sm font-medium text-gold-600 hover:text-gold-500"
              >
                hello@thegabrielgroup.com
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-navy-950/10 p-8 sm:p-10">
            <InquiryForm />
          </div>
        </Container>
      </section>
    </>
  );
}
