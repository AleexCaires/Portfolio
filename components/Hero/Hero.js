import React from "react";
import Link from "next/link";
import {
  HeroSection,
  HeroBackdrop,
  HeroCode,
  HeroGrid,
  HeroLine,
  HeroTitle,
  HeroDescription,
  HeroWord,
  HeroName,
  HeroContent,
  HeroText,
  HeroActions,
  HeroMeta,
  HeroPrimaryLink,
  HeroSecondaryLink,
  ScrollButton,
  Sidebar,
  SidebarIcons,
  SidebarLink,
  GitIcon,
  CodePenIcon,
  LinkedInIcon,
  TwitterIcon,
  ScrollDownButton,
} from "./Hero.styles";

const codeLines = [
  "// Sync approved briefs and queue a first-draft build",
  "import { createExperience } from './tracking';",
  "import { dispatchBuild } from './github';",
  "",
  "export async function syncBriefs(section) {",
  "  const tasks = await asana.getTasks(section);",
  "",
  "  for (const task of tasks) {",
  "    const brief = parseBrief(task.notes);",
  "    if (!brief.events.length) continue;",
  "",
  "    const experience = await createExperience({",
  "      id: brief.ticket,",
  "      client: brief.client,",
  "      events: brief.events,",
  "    });",
  "",
  "    await dispatchBuild({",
  "      taskId: task.gid,",
  "      experienceId: experience.id,",
  "      version: 'v0',",
  "    });",
  "  }",
  "  return tasks.length;",
  "}",
  "",
  "const app = express();",
  "app.use(helmet(), express.json());",
  "app.get('/api/health', (req, res) => res.json({ ok: true }));",
  "",
];

const KEYWORDS = /\b(import|from|export|async|function|const|await|for|of|if|continue|return)\b/;

function highlight(line, index) {
  if (line.trim().startsWith("//")) {
    return (
      <span key={index} className="cm">
        {line}
      </span>
    );
  }
  const parts = line.split(/('[^']*'|\b(?:import|from|export|async|function|const|await|for|of|if|continue|return)\b)/);
  return (
    <span key={index}>
      {parts.map((part, i) => {
        if (part.startsWith("'")) return <span key={i} className="str">{part}</span>;
        if (KEYWORDS.test(part)) return <span key={i} className="kw">{part}</span>;
        return part;
      })}
    </span>
  );
}

export default function Hero() {
  return (
    <>
      <HeroSection id="Home">
        <HeroBackdrop aria-hidden="true">
          <HeroGrid />
          <HeroCode>
            <pre>
              {[...codeLines, ...codeLines].map((line, i) => (
                <React.Fragment key={i}>
                  {highlight(line, i)}
                  {"\n"}
                </React.Fragment>
              ))}
            </pre>
          </HeroCode>
        </HeroBackdrop>
        <HeroContent>
          <HeroLine></HeroLine>
          <HeroText>
            <HeroTitle>Full-stack engineer based in London</HeroTitle>
            <HeroName>Alex Caires</HeroName>
            <HeroDescription>I build internal platforms and AI automation that take manual work off teams&apos; plates.</HeroDescription>
            <HeroWord>I work across React, Node.js and Google Cloud, from API and database design to the UI, and I use Claude Code to turn briefs into working first drafts.</HeroWord>
            <HeroActions>
              <Link href="/#Projects" passHref>
                <HeroPrimaryLink>See selected work</HeroPrimaryLink>
              </Link>
              <Link href="/#Contact" passHref>
                <HeroSecondaryLink>Start a conversation</HeroSecondaryLink>
              </Link>
            </HeroActions>
          </HeroText>
        </HeroContent>
        <Sidebar>
          <SidebarIcons>
            <SidebarLink aria-label="GitHub profile" target="_blank" href="https://github.com/AleexCaires" rel="noopener noreferrer">
              <GitIcon></GitIcon>
            </SidebarLink>
            <SidebarLink aria-label="CodePen profile" target="_blank" href="https://codepen.io/AlexDesigns" rel="noopener noreferrer">
              <CodePenIcon></CodePenIcon>
            </SidebarLink>
            <SidebarLink aria-label="LinkedIn profile" target="_blank" href="https://www.linkedin.com/in/alex-caires-b7b39b174/" rel="noopener noreferrer">
              <LinkedInIcon></LinkedInIcon>
            </SidebarLink>
            <SidebarLink aria-label="Twitter profile" target="_blank" href="https://twitter.com/tiiagoaleex" rel="noopener noreferrer">
              <TwitterIcon></TwitterIcon>
            </SidebarLink>
            <span></span>
          </SidebarIcons>
        </Sidebar>
        <ScrollDownButton>
          <Link href="/#About" passHref>
            <ScrollButton aria-label="Scroll to About section" />
          </Link>
        </ScrollDownButton>
      </HeroSection>
    </>
  );
}
