export type Project = {
  id: string;
  name: string;
  description: string;
  approach: string[];
  impact?: string;
  tech: string[];
};

export const projects: Project[] = [
  {
    id: "40grid-york-ie",
    name: "40GRID — Browser & Automation-Driven Business Processes (York IE)",
    description:
      "End-to-end manual QA of 40GRID browser workflows and automation-driven business processes — functional, smoke, integration, regression, UAT, customer validation sessions, and Level 1 support.",
    approach: [
      "Requirement and workflow analysis to identify testing gaps",
      "Full testing cycles — functional, smoke, integration, regression, UAT",
      "Customer-facing validation sessions with real-time feedback capture",
      "Level 1 support, defect reproduction, and escalation",
      "Go / No-Go release readiness recommendations to dev and release teams",
      "Defect documentation in Linear with reproduction evidence",
      "Regression cycles before go-live to support production stability",
    ],
    impact:
      "Reduced post-release defect leakage by 60% through structured regression validation.",
    tech: ["Manual Testing", "UAT", "Linear", "Level 1 Support", "Go-Live Support"],
  },
  {
    id: "enterprise-collab-tech-mahindra",
    name: "Enterprise Collaboration Platform (Tech Mahindra)",
    description:
      "Manual QA across multiple modules of an Enterprise Collaboration Platform — functional, system, regression, exploratory, and navigation testing. Onsite client comms earned the BRAVO Award.",
    approach: [
      "Multi-module manual testing — functional, system, regression, exploratory, navigation",
      "Test plans, strategies, and cases prepared from business requirements",
      "Stakeholder requirement clarification for new features",
      "Smoke and sanity gates before production deployments",
      "Complete defect lifecycle management in JIRA",
      "Onsite client communication and requirement clarification",
    ],
    impact:
      "Improved sprint quality metrics and earned the BRAVO Award for client-facing delivery.",
    tech: ["Manual Testing", "JIRA", "Enterprise Collaboration"],
  },
  {
    id: "social-media-lodestone",
    name: "Social Media Platform (Lodestone Software Solution)",
    description:
      "Manual QA for a web-based social media platform — 500+ manual test cases per quarter aligned with user stories, with onshore team collaboration.",
    approach: [
      "500+ manual test cases per quarter aligned to user stories",
      "Detailed test plans and structured methodologies",
      "Functional, regression, and navigation testing of web applications",
      "Onshore team collaboration within sprint timelines",
      "Defect logging with clear documentation and reproduction",
    ],
    impact:
      "Delivered validated features at scale within sprint timelines.",
    tech: ["Manual Testing", "Functional", "Regression", "Navigation"],
  },
  {
    id: "unipharm-qa",
    name: "Unipharm — Hybrid Manual + Selenium Automation",
    description:
      "Hybrid manual + Selenium automation QA for Unipharm core product features — system, navigation, functional, and exploratory testing with JIRA + Freedcamp defect tracking.",
    approach: [
      "Hybrid manual and Selenium automation for core product features",
      "Test cases written from functional specification documents",
      "System, navigation, functional, and exploratory testing",
      "Defect tracking in JIRA and Freedcamp",
    ],
    impact:
      "Documented 100+ critical defects across system workflows.",
    tech: ["Selenium", "Manual Testing", "JIRA", "Freedcamp"],
  },
];
