import { About } from "@/components/dusk/about";
import { Contact } from "@/components/dusk/contact";
import { Experience } from "@/components/dusk/experience";
import { Hero } from "@/components/dusk/hero";
import { Skills } from "@/components/dusk/skills";
import { Work } from "@/components/dusk/work";
import { projects } from "@/content/projects";

export default function HomePage() {
  const ordered = [...projects].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  return (
    <>
      <Hero />
      <Work projects={ordered} />
      <Experience />
      <Skills />
      <About />
      <Contact />
    </>
  );
}
