import Head from "next/head";
import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import Experience from "../components/Experience/Experience";
import Projects from "../components/Projects/Projects";
import Contact from "../components/Contact/Contact";

export default function Home() {
  return (
    <>
      <Head>
        <title>Alex Caires | Full-Stack Engineer</title>
        <meta name="description" content="Alex Caires, full-stack developer in London building internal platforms and AI automation with React, TypeScript, Node.js and Google Cloud." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#071521" />
        <meta property="og:title" content="Alex Caires | Full-Stack Engineer" />
        <meta property="og:description" content="Full-stack developer in London building internal platforms and AI automation with React, TypeScript, Node.js and Google Cloud." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://alex-portfolio-aleexcaires-projects.vercel.app/" />
        <meta property="og:image" content="https://alex-portfolio-aleexcaires-projects.vercel.app/og-image.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Alex Caires, full-stack developer: internal platforms and AI automation" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Alex Caires | Full-Stack Engineer" />
        <meta name="twitter:description" content="Selected work, experience, and contact details for Alex Caires, a full-stack developer based in London." />
        <meta name="twitter:image" content="https://alex-portfolio-aleexcaires-projects.vercel.app/og-image.png" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Contact />
    </>
  );
}
