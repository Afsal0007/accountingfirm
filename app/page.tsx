import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { WhyChoose } from "@/components/site/WhyChoose";
import { Testimonials } from "@/components/site/Testimonials";

export default function HomePage() {
  return (
    <main id="top">
      <Hero />
      <About />
      <Services />
      <WhyChoose />
      <Testimonials />
    </main>
  );
}
