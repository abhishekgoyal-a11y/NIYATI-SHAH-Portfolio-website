export type SkillCategory = {
  id: string;
  title: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "testing",
    title: "Testing",
    skills: [
      "Manual Testing",
      "Functional Testing",
      "Regression Testing",
      "End-to-End Workflow Validation",
      "Exploratory Testing",
      "System Testing",
      "API Testing",
      "Integration Testing",
      "Smoke & Sanity Testing",
      "Usability Testing",
      "Navigation Testing",
      "UAT",
    ],
  },
  {
    id: "qa-process",
    title: "QA Process",
    skills: [
      "SDLC",
      "STLC",
      "Agile / Scrum",
      "Requirement Analysis",
      "Test Plan & Test Strategy",
      "Test Case Design",
      "Defect Lifecycle Management",
      "Root Cause Documentation",
      "Traceability",
    ],
  },
  {
    id: "tools",
    title: "Tools",
    skills: ["JIRA", "Linear", "Bugzilla", "Freedcamp", "Trello", "Notion"],
  },
  {
    id: "automation",
    title: "Automation (Supporting)",
    skills: [
      "Playwright",
      "Selenium",
      "Appium",
      "Maestro (mobile)",
      "TypeScript",
      "Java",
      "JavaScript",
    ],
  },
  {
    id: "ai-rpa",
    title: "AI & RPA",
    skills: [
      "AI tools for Test Case Generation",
      "AI tools for Defect Logging",
      "UiPath (RPA)",
    ],
  },
  {
    id: "soft-skills",
    title: "Soft Skills",
    skills: [
      "Analytical Thinking",
      "Cross-Functional Collaboration",
      "Client Communication",
      "Team Leadership",
      "Time Management",
    ],
  },
];
