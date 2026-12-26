"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExperienceTimeline } from "@/components/ui/ExperienceTimeline";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      className="section-padding"
      aria-label="Experience"
    >
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Experience"
          title="Where I&rsquo;ve been building quality."
          description="7+ years across York IE (40GRID), Tech Mahindra (Enterprise Collaboration Platform), Lodestone (Social Media + Unipharm), and seven years prior as Assistant Professor / Researcher."
        />
        <ExperienceTimeline items={experience} />
      </div>
    </section>
  );
}
