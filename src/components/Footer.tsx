import Link from "next/link";
import Container from "./Container";

const columns = [
  {
    heading: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/services", label: "Services" },
      { href: "/our-work", label: "Our Work" },
    ],
  },
  {
    heading: "Get Started",
    links: [
      { href: "/talent-brand-inquiry", label: "Talent Brand Inquiry" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-white/70">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-serif text-xl font-semibold text-white">
            The Gabriel Group
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
            We help ambitious organizations build talent brands, recruitment
            strategies, and workforce programs that win the people who matter
            most.
          </p>
          <a
            href="mailto:hello@thegabrielgroup.com"
            className="mt-6 inline-block text-sm font-medium text-gold-300 hover:text-gold-200"
          >
            hello@thegabrielgroup.com
          </a>
        </div>

        {columns.map((col) => (
          <div key={col.heading}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              {col.heading}
            </p>
            <ul className="mt-4 flex flex-col gap-3">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/40 sm:flex-row">
          <p>&copy; {year} The Gabriel Group. All rights reserved.</p>
          <p>Talent brand &amp; workforce consulting.</p>
        </Container>
      </div>
    </footer>
  );
}
