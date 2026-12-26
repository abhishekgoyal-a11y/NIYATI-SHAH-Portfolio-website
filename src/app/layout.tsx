import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { personal } from "@/data/personal";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://niyati-shah.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Niyati Shah | Senior QA Analyst Engineer | Manual Testing · UAT · Regression",
    template: "%s | Niyati Shah",
  },
  description:
    "Portfolio of Niyati Shah — Senior QA Analyst Engineer with 7+ years in manual software testing within Agile / Scrum teams. Reduced post-release defect leakage by 60% through structured regression. PhD in Computer Science.",
  keywords: [
    "Niyati Shah",
    "Senior QA Analyst Engineer",
    "Manual Testing",
    "Functional Testing",
    "Regression Testing",
    "UAT",
    "Exploratory Testing",
    "Integration Testing",
    "System Testing",
    "Smoke Testing",
    "Sanity Testing",
    "Usability Testing",
    "Navigation Testing",
    "API Testing",
    "SDLC",
    "STLC",
    "Agile Scrum",
    "Test Plan",
    "Test Strategy",
    "Test Case Design",
    "Defect Lifecycle",
    "RTM",
    "JIRA",
    "Linear",
    "Bugzilla",
    "Freedcamp",
    "Trello",
    "Notion",
    "Playwright",
    "Selenium",
    "Appium",
    "Maestro",
    "TypeScript",
    "Java",
    "JavaScript",
    "UiPath",
    "RPA",
    "AI Test Case Generation",
    "Ahmedabad",
    "York IE",
    "Tech Mahindra",
    "BRAVO Award",
  ],
  authors: [{ name: personal.name }],
  creator: personal.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title:
      "Niyati Shah | Senior QA Analyst Engineer | Manual Testing",
    description:
      "Portfolio of Niyati Shah — 7+ years in manual software testing with structured regression that cut post-release defects by 60%.",
    siteName: `${personal.name} — Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Niyati Shah | Senior QA Analyst Engineer",
    description:
      "Manual QA with research depth — PhD in Computer Science, 7+ years in Agile / Scrum delivery.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
  ],
  width: "device-width",
  initialScale: 1,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  jobTitle: "Senior QA Analyst Engineer",
  email: `mailto:${personal.email}`,
  telephone: personal.phone,
  url: siteUrl,
  sameAs: [personal.links.linkedin],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ahmedabad",
    addressCountry: "IN",
  },
  worksFor: {
    "@type": "Organization",
    name: "York IE",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "CU Shah University",
  },
  knowsAbout: [
    "Manual Testing",
    "Functional Testing",
    "Regression Testing",
    "UAT",
    "Exploratory Testing",
    "Integration Testing",
    "System Testing",
    "Test Plan",
    "Test Strategy",
    "Defect Lifecycle",
    "JIRA",
    "Linear",
    "Playwright",
    "Selenium",
    "Appium",
    "Maestro",
    "UiPath",
    "RPA",
    "AI Tools for Test Case Generation",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Script
          id="ld-person"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
