import { Hero } from "@/components/home/hero";
import { About } from "@/components/home/about";
import { PracticeAreas } from "@/components/home/practice-areas";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { Process } from "@/components/home/process";
import { Testimonials } from "@/components/home/testimonials";
import { Cta } from "@/components/home/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <PracticeAreas />
      <WhyChooseUs />
      <Process />
      <Testimonials />
      <Cta />
    </>
  );
}
