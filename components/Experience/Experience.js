import React from "react";
import { ExperienceMobile, ExperienceDesktop } from "../ExperienceComponent/ExperienceComponent";
import { Container } from "../Container/Container";
import { Headings } from "../Headings/Headings";
import { ExperienceDesktopOnly, ExperienceMobileOnly } from "./Experience.styles";

export default function Experience() {
  const ExperienceData = [
    {
      position: "Full Stack Lead",
      company: "Conversio",
      date: "Mar 2022 - Present",
      description: [
        "Lead developer on Control Panel, Conversio's internal platform on GCP (React, Node.js/Express on Cloud Run, PostgreSQL, Docker), used by 15 staff and replacing 5+ separate tools.",
        "Built an AI pipeline that turns Asana briefs and Figma designs into first-draft experiment code with Claude Code, and automated analytics event creation from approved briefs.",
        "Built A/B tests on high-traffic sites for Ocado, Liverpool FC, Laithwaites and Belmond, with GA4 and Adobe Analytics tracking.",
        "Joined as Junior Frontend Developer (Mar 2022), promoted to Frontend Developer (Sep 2022) and Full Stack Lead (Sep 2025).",
      ],
    },
    {
      position: "Frontend Developer (part-time contract)",
      company: "AstraZeneca",
      date: "Mar 2021 - 2023",
      description: `Supported product updates, UI improvements, and new feature delivery, including interactive SVG map work for a web application used by a large international audience.`,
    },
    {
      position: "Freelance Frontend Developer",
      company: "Freelance",
      date: "Sep 2020 - Aug 2021",
      description: [
        "RenderMedia: built a mobile-first product launch page on an existing WordPress theme with a flexible ACF content setup.",
        "Caffe Nero: built a WordPress template that parsed JSON menu data and rendered it per language (PHP, JavaScript, SASS).",
        "EveryFriday: delivered templates, landing pages and codebase updates for multiple client sites.",
        "Sharp Europe: extended the Future of Work microsite and rebuilt its blog (HTML, SASS, JavaScript).",
        "Lyxor ETF: built interactive web banners for European campaigns from storyboards.",
      ],
    },
  ];

  return (
    <Container id="Experience">
      <Headings number="2" heading="Experience" position="right" />
      <ExperienceMobileOnly>
        <ExperienceMobile data={ExperienceData} />
      </ExperienceMobileOnly>
      <ExperienceDesktopOnly>
        <ExperienceDesktop data={ExperienceData} />
      </ExperienceDesktopOnly>
    </Container>
  );
}
