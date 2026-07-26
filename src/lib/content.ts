export type Service = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    slug: "employer-branding",
    name: "Employer Branding",
    summary:
      "Define the story that makes candidates choose you and employees stay.",
    description:
      "We uncover what makes your culture genuinely distinct, then translate it into a brand platform, visual identity, and messaging framework your recruiters and leaders can use every day.",
    deliverables: [
      "Employer value proposition (EVP)",
      "Brand voice & messaging guide",
      "Careers site & content strategy",
      "Employee storytelling program",
    ],
  },
  {
    slug: "recruitment-marketing",
    name: "Recruitment Marketing",
    summary:
      "Turn your talent brand into a pipeline of qualified, ready-to-move candidates.",
    description:
      "From job ad copy to always-on social campaigns, we build recruitment marketing engines that get the right roles in front of the right people, on the channels they actually use.",
    deliverables: [
      "Channel & campaign strategy",
      "Job ad and landing page optimization",
      "Social & content calendars",
      "Performance dashboards",
    ],
  },
  {
    slug: "talent-acquisition-strategy",
    name: "Talent Acquisition Strategy",
    summary:
      "Rebuild the hiring engine so growth doesn't outpace your ability to staff it.",
    description:
      "We assess your current sourcing, interviewing, and offer process end to end, then redesign the workflow, scorecards, and tooling so talent acquisition can scale with the business.",
    deliverables: [
      "Hiring process & workflow audit",
      "Sourcing & pipeline strategy",
      "Interview and scorecard design",
      "ATS & tooling recommendations",
    ],
  },
  {
    slug: "executive-search",
    name: "Executive Search",
    summary:
      "Confidential, high-touch search for leadership and board-level roles.",
    description:
      "For roles where the wrong hire is expensive, we run a rigorous, discreet search process, combining deep market mapping with structured assessment to find leaders who fit the mission.",
    deliverables: [
      "Market mapping & target lists",
      "Confidential candidate outreach",
      "Structured assessment & referencing",
      "Offer strategy & negotiation support",
    ],
  },
  {
    slug: "workforce-consulting",
    name: "Workforce Consulting",
    summary:
      "Plan the workforce you'll need two years from now, not just the openings you have today.",
    description:
      "We help People and Talent leaders model headcount, skills, and org design against business strategy, so hiring plans, budgets, and internal mobility programs stay aligned.",
    deliverables: [
      "Workforce & headcount planning",
      "Org design & job architecture",
      "Skills & internal mobility mapping",
      "Talent analytics & reporting",
    ],
  },
  {
    slug: "culture-and-dei",
    name: "Culture & Belonging",
    summary:
      "Build a culture and inclusion strategy that shows up in every hiring decision.",
    description:
      "We work with leadership to define cultural principles and belonging goals, then embed them into hiring practices, onboarding, and the everyday employee experience.",
    deliverables: [
      "Culture principles workshops",
      "Inclusive hiring practice design",
      "Onboarding experience design",
      "Listening & measurement programs",
    ],
  },
];

export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  service: string;
  challenge: string;
  approach: string[];
  results: { stat: string; label: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "high-growth-saas-talent-brand",
    client: "High-Growth SaaS Company",
    industry: "Software",
    service: "Employer Branding & Recruitment Marketing",
    challenge:
      "A fast-scaling SaaS company was doubling headcount annually but had no talent brand to speak of — candidates couldn't tell it apart from competitors, and offer-decline rates were climbing.",
    approach: [
      "Ran culture and EVP discovery workshops with employees across every department",
      "Built a new employer value proposition and messaging framework",
      "Redesigned the careers site and launched an employee storytelling series",
      "Stood up always-on recruitment marketing campaigns for priority roles",
    ],
    results: [
      { stat: "38%", label: "increase in qualified applicants" },
      { stat: "22%", label: "drop in offer-decline rate" },
      { stat: "4 mo", label: "from kickoff to relaunched careers site" },
    ],
  },
  {
    slug: "regional-health-system-hiring",
    client: "Regional Healthcare System",
    industry: "Healthcare",
    service: "Talent Acquisition Strategy & Workforce Consulting",
    challenge:
      "Clinical staffing shortages were driving up agency spend, and the hiring process for nursing roles took nearly twice as long as the market average.",
    approach: [
      "Audited the end-to-end hiring workflow across five facilities",
      "Redesigned sourcing, screening, and interview scorecards for clinical roles",
      "Modeled two-year workforce and skills needs alongside facility leadership",
      "Rolled out a new internal mobility and referral program",
    ],
    results: [
      { stat: "31%", label: "faster time-to-fill for clinical roles" },
      { stat: "$2.4M", label: "reduction in annual agency spend" },
      { stat: "5", label: "facilities transitioned to the new process" },
    ],
  },
  {
    slug: "consumer-retail-executive-search",
    client: "National Consumer Retailer",
    industry: "Retail",
    service: "Executive Search",
    challenge:
      "Following a leadership transition, the company needed a new Chief People Officer who could rebuild trust with a distributed frontline workforce during a period of major change.",
    approach: [
      "Mapped the executive talent market across retail and adjacent industries",
      "Ran a confidential, structured search alongside the board search committee",
      "Facilitated structured assessments centered on change leadership",
      "Advised on offer strategy and a 100-day onboarding plan",
    ],
    results: [
      { stat: "11 wks", label: "from kickoff to signed offer" },
      { stat: "5", label: "final candidates presented to the board" },
      { stat: "100-day", label: "onboarding plan co-designed with the CPO" },
    ],
  },
  {
    slug: "manufacturing-culture-program",
    client: "Multi-Site Manufacturer",
    industry: "Manufacturing",
    service: "Culture & Belonging",
    challenge:
      "Frontline turnover was well above industry benchmarks, and exit interviews pointed to inconsistent management practices and a disconnect between stated values and daily reality.",
    approach: [
      "Facilitated culture principle workshops with frontline teams and plant managers",
      "Redesigned onboarding for hourly employees across four plants",
      "Trained supervisors on inclusive, consistent people practices",
      "Launched a quarterly listening program tied to leadership scorecards",
    ],
    results: [
      { stat: "19%", label: "reduction in first-year turnover" },
      { stat: "4", label: "manufacturing sites onboarded to the new program" },
      { stat: "+14 pts", label: "engagement score improvement year over year" },
    ],
  },
];
