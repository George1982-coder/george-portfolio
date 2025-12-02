import Hero from "@/app/components/Hero";
import About from "@/app/components/About";
import Work from "@/app/components/Work";
import Testimonials from "@/app/components/Testimonials";
import Contact from "@/app/components/Contact";
import MouseSpotlight from "@/app/components/MouseSpotlight";

export default function HomePage() {
  return (
    <main>
      <MouseSpotlight />
      <Hero />
      <About />
      <Work />
      <Testimonials />
      <Contact />
    </main>
  );
}
