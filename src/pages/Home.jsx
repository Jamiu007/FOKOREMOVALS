import Hero from "../components/Hero";
import Services from "../components/Services";
import Banner from "../components/Banner";
import About from "../components/About";
import CTA from "../components/CTA";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Banner />
      <About />
      <CTA />
      <Contact className="bg-white" />
    </>
  );
}
