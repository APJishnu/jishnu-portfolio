import { About, Contact, Stack } from "@/components/home/about-contact";
import { Experience } from "@/components/home/experience";
import { Hero } from "@/components/home/hero";
import { Work } from "@/components/home/work";

// Durations ("2 yrs 4 mos") are computed from dates at render time: refresh daily.
export const revalidate = 86400;

export default function HomePage() {
  return (
    <>
      <Hero />
      <Work />
      <Experience />
      <Stack />
      <About />
      <Contact />
    </>
  );
}
