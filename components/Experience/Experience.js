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
      description: `Lead developer on Control Panel, Conversio's internal platform on GCP (React, Node.js/Express on Cloud Run, PostgreSQL, Docker), used by 15 staff and replacing 5+ separate tools. Built an AI pipeline that turns Asana briefs and Figma designs into first-draft experiment code with Claude Code, and automated analytics event creation from approved briefs. Joined as Junior Frontend Developer (Mar 2022), promoted to Frontend Developer (Sep 2022), building A/B tests on high-traffic sites for Ocado, Liverpool FC, Laithwaites and Belmond, then Full Stack Lead (Sep 2025).`,
    },
    {
      position: "Frontend Developer (part-time contract)",
      company: "AstraZeneca",
      date: "Mar 2021 - 2023",
      description: `Supported product updates, UI improvements, and new feature delivery, including interactive SVG map work for a web application used by a large international audience.`,
    },
    {
      position: "Freelance Frontend Developer",
      company: "RenderMedia",
      date: "May 2021",
      description: `Led the build for a mobile-first product launch page designed to increase conversion, aligning the implementation with an existing WordPress theme and a flexible ACF-driven content setup.`,
    },
    {
      position: "Freelance Frontend Developer",
      company: "Caffe Nero",
      date: "May 2021",
      description: `Built a WordPress page template that parsed JSON content, selected language-specific menu data, and rendered it in a responsive layout using PHP, JavaScript, and SASS.`,
    },
    {
      position: "Freelance Frontend Developer",
      company: "EveryFriday",
      date: "Mar 2021 - Aug 2021",
      description: `Delivered templates, landing pages, and codebase updates for multiple client sites, with careful cross-browser QA and reusable CMS-driven page structures.`,
    },
    {
      position: "Freelance Frontend Developer",
      company: "Sharp Europe",
      date: "Sep 2020 - Dec 2020",
      description: `Extended and refreshed the Future of Work microsite, including a full rebuild of the blog experience from detailed design direction using HTML, SASS, and modern JavaScript.`,
    },
    {
      position: "Freelance Frontend Developer",
      company: "Lyxor ETF",
      date: "Sep 2020 - Dec 2020",
      description: `Built interactive web banners for multiple European campaigns, translating storyboard concepts into performant assets with strong visual fidelity.`,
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
