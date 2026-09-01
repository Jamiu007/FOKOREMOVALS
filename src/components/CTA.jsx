import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section className="bg-gradient-to-r from-brand-blue to-brand-blue-dark py-20 text-center">
      <div className="mx-auto max-w-2xl px-6">
        <h2 className="font-display text-4xl font-bold text-white sm:text-5xl">
          Get a Free Quote Today
        </h2>
        <p className="mt-3 text-lg text-white/85">Ready to move?</p>
        <Link
          to="/contact"
          className="mt-8 inline-block rounded-xl bg-white px-8 py-3.5 font-semibold text-brand-blue shadow-lg transition-transform hover:scale-105"
        >
          Request a Quote
        </Link>
      </div>
    </section>
  );
}
