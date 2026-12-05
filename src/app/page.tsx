import { About } from "@/components/dusk/about";
import { Cta } from "@/components/dusk/cta";
import { Hero } from "@/components/dusk/hero";
import { Journey } from "@/components/dusk/journey";
import { Process } from "@/components/dusk/process";
import { Projects } from "@/components/dusk/projects";
import { TechStack } from "@/components/dusk/tech-stack";
import { projects } from "@/content/projects";

export default function HomePage() {
  const ordered = [...projects].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  return (
    <>
      <Hero />
      <TechStack />
      <Process />
      <Projects projects={ordered} />
      <Journey />
      <About />
      <Cta />
    </>
  );
}
