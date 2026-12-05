import { About, Contact, Stack } from "@/components/home/about-contact";
import { Experience } from "@/components/home/experience";
import { Hero } from "@/components/home/hero";
import { RequestLog } from "@/components/home/request-log";
import { Highlights } from "@/components/home/highlights";
import { Work } from "@/components/home/work";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Highlights />
      <RequestLog />
      <Work />
      <Experience />
      <Stack />
      <About />
      <Contact />
    </>
  );
}
