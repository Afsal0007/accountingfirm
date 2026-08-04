import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { WhyChoose } from "@/components/site/WhyChoose";
import { Testimonials } from "@/components/site/Testimonials";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About variant="home" />
      <Services showViewAll />
      <WhyChoose />
      <Testimonials />
    </main>
  );
}
