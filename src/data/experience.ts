export type StackGroup = { label: string; items: string[] };

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location?: string;
  summary: string;
  achievements: string[];
  stackGroups: StackGroup[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Senior Quality Analyst Engineer — Project: 40GRID",
    company: "York IE",
    period: "Jul 2024 – Present",
    summary:
      "End-to-end manual QA of browser-based workflows and automation-driven business processes for 40GRID before customer delivery — covering functional, smoke, integration, regression, UAT, and customer-facing validation. Delivered a 60% post-release defect-leakage reduction through structured regression.",
    achievements: [
      "Perform end-to-end manual testing of browser-based workflows and automation-driven business processes before customer delivery.",
      "Analyze functional requirements, complex business processes, and application workflows to identify testing gaps, requirements defects, and residual risks.",
      "Independently execute full testing cycles covering functional, smoke, integration, regression, and UAT validation.",
      "Conduct customer-facing validation sessions, guiding users through workflows and capturing real-time feedback.",
      "Provide Level 1 support — identify issues, reproduce defects, and escalate to development teams.",
      "Assess test results and outstanding defects to provide clear Go / No-Go release readiness recommendations to development and release teams.",
      "Take part in phases of SDLC and STLC.",
      "Document defects in Linear with reproduction steps, expected vs actual results, severity classification, and supporting evidence.",
      "Run regression cycles before go-live releases to support production stability.",
      "Collaborate with developers, product managers, and business analysts; refine test processes and documentation standards.",
      "Reduced post-release defect leakage by 60% through structured regression validation.",
    ],
    stackGroups: [
      { label: "Testing", items: ["Functional", "Smoke", "Integration", "Regression", "UAT", "E2E"] },
      { label: "Tools", items: ["Linear"] },
      { label: "Support", items: ["Level 1 Support", "Customer Validation", "Go-Live Support"] },
    ],
  },
  {
    role: "Senior Quality Analyst Engineer — Project: Enterprise Collaboration Platform",
    company: "Tech Mahindra",
    period: "Jan 2022 – Jul 2024",
    summary:
      "Manual QA for an Enterprise Collaboration Platform across multiple modules — functional, system, regression, exploratory, and navigation testing. Led onsite client communication and earned the BRAVO Award.",
    achievements: [
      "Executed manual testing strategies across multiple modules — functional, system, regression, exploratory, and navigation testing.",
      "Prepared test plans, test strategies, and test cases from business requirements; clarified new-feature requirements with stakeholders.",
      "Ran smoke and sanity tests before production deployments to confirm system stability.",
      "Managed the complete defect lifecycle in JIRA — ensuring timely resolution and retesting.",
      "Led onsite client communication and took part in requirement clarification discussions.",
      "Improved sprint quality metrics through proactive validation and requirement gap analysis.",
      "Recognised with the BRAVO Award.",
    ],
    stackGroups: [
      { label: "Testing", items: ["Functional", "System", "Regression", "Exploratory", "Navigation", "Smoke", "Sanity"] },
      { label: "Tools", items: ["JIRA"] },
      { label: "Leadership", items: ["Onsite Client Comm", "Requirement Clarification"] },
    ],
  },
  {
    role: "Test Engineer — Project: Social Media Platform",
    company: "Lodestone Software Solution",
    period: "Apr 2020 – Dec 2021",
    summary:
      "Manual QA for a social media platform — authored 500+ test cases per quarter aligned to user stories, detailed test plans, functional, regression, and navigation testing for web applications.",
    achievements: [
      "Authored and executed 500+ manual test cases per quarter aligned with user stories.",
      "Designed detailed test plans and established structured testing methodologies.",
      "Performed functional, regression, and navigation testing for web-based applications.",
      "Worked with onshore teams to deliver validated features within sprint timelines.",
      "Logged and tracked defects with clear documentation and reproduction scenarios.",
    ],
    stackGroups: [
      { label: "Testing", items: ["Functional", "Regression", "Navigation"] },
      { label: "Scale", items: ["500+ cases / quarter"] },
    ],
  },
  {
    role: "QA Engineer (Manual & Automation) — Project: Unipharm",
    company: "Lodestone / Independent",
    period: "Jul 2019 – Mar 2020",
    summary:
      "Hybrid manual and Selenium automation QA for Unipharm core product features — system, navigation, functional, and exploratory testing with JIRA + Freedcamp defect tracking.",
    achievements: [
      "Conducted hybrid manual and automation testing (Selenium) for core product features.",
      "Wrote test cases from functional specification documents to validate new business requirements before production releases.",
      "Performed system, navigation, functional, and exploratory testing.",
      "Identified and documented 100+ critical defects across system workflows in JIRA and Freedcamp.",
    ],
    stackGroups: [
      { label: "Automation", items: ["Selenium"] },
      { label: "Testing", items: ["System", "Navigation", "Functional", "Exploratory"] },
      { label: "Tools", items: ["JIRA", "Freedcamp"] },
    ],
  },
  {
    role: "Assistant Professor / Researcher",
    company: "BCA College",
    period: "2012 – 2019",
    summary:
      "Delivered Computer Science lectures and guided student laboratory sessions — complemented by academic research alongside teaching responsibilities.",
    achievements: [
      "Delivered lectures on Computer Science topics and guided student laboratory sessions.",
      "Conducted academic research in computing fields alongside teaching responsibilities.",
    ],
    stackGroups: [
      { label: "Teaching", items: ["Computer Science Lectures", "Lab Sessions"] },
      { label: "Research", items: ["Academic Research in Computing"] },
    ],
  },
];
