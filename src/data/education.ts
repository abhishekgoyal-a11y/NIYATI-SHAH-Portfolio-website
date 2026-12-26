export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  detail?: string;
};

export type Certification = {
  title: string;
  issuer: string;
  date?: string;
};

export type Achievement = {
  title: string;
  detail?: string;
};

export const education: EducationItem[] = [
  {
    degree: "Ph.D. in Computer Science",
    institution: "CU Shah University",
    period: "June 2021",
  },
  {
    degree: "Master of Science in IT",
    institution: "Kadi Sarva Vishwavidyalaya",
    period: "2010 – 2012",
    detail: "73.20%",
  },
  {
    degree: "Bachelor of Computer Application",
    institution: "Gujarat University",
    period: "2007 – 2010",
    detail: "75.50%",
  },
];

export const certifications: Certification[] = [
  {
    title: "Automation Testing using Selenium (Java)",
    issuer: "Certification",
  },
  {
    title: "Mobile Testing using Appium",
    issuer: "Certification",
  },
  {
    title: "Basic & Advanced RPA Developer — UiPath (Excellence Certificate)",
    issuer: "UiPath",
  },
];

export const achievements: Achievement[] = [
  {
    title: "BRAVO Award — Tech Mahindra",
    detail: "For Enterprise Collaboration Platform delivery and onsite client communication.",
  },
  {
    title: "60% Post-Release Defect Leakage Reduction",
    detail: "Through structured regression validation at York IE (40GRID).",
  },
  {
    title: "500+ Manual Test Cases per Quarter",
    detail: "Authored and executed on the Lodestone Social Media Platform.",
  },
];
