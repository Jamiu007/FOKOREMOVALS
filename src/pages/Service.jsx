import Hero from "../components/Hero";
import Services from "../components/Services";
import WhyChoose from "../components/WhyChoose";
import CTA from "../components/CTA";

export default function Service() {
  return (
    <>
      <Hero />
      <div className="pt-32 pb-4 text-center">
        <h1 className="font-display text-4xl font-bold text-brand-ink sm:text-5xl">
          Our Services
        </h1>
        <p className="mx-auto mt-4 max-w-xl px-6 text-brand-slate">
          Everything you need for a smooth move, from a single item to a
          full office relocation.
        </p>
      </div>
      <Services showAllLink={false} />
      <WhyChoose />
      <CTA />
    </>
  );
}
