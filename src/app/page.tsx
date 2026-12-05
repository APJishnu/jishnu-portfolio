import { About, Contact, Stack } from "@/components/home/about-contact";
import { Experience } from "@/components/home/experience";
import { Hero } from "@/components/home/hero";
import { Highlights } from "@/components/home/highlights";
import { Work } from "@/components/home/work";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Highlights />
      <Work />
      <Experience />
      <Stack />
      <About />
      <Contact />
    </>
  );
}
