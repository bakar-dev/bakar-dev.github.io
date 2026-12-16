import { Hero } from "@/components/sections/Hero";
import { Timeline } from "@/components/sections/Timeline";
import { SkillsGalaxy } from "@/components/sections/SkillsGalaxy";
import { Projects } from "@/components/sections/Projects";
import { Architecture } from "@/components/sections/Architecture";
import { Assistant } from "@/components/sections/Assistant";
import { Terminal } from "@/components/sections/Terminal";
import { Contact } from "@/components/sections/Contact";
import { profile } from "@/lib/data";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    description: profile.tagline,
    email: profile.email,
    url: "https://bakar-dev.github.io",
    sameAs: profile.socials.filter((s) => s.label !== "Email").map((s) => s.href),
    knowsAbout: [
      "Full-Stack Engineering",
      "React",
      "Next.js",
      "Node.js",
      "NestJS",
      "PostgreSQL",
      "Retrieval-augmented generation",
      "LLM agents",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Timeline />
      <SkillsGalaxy />
      <Projects />
      <Architecture />
      <Assistant />
      <Terminal />
      <Contact />
    </>
  );
}
