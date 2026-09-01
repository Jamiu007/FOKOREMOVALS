import { Link } from "react-router-dom";
import { services } from "../data/content";

export default function Services({ showAllLink = true }) {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="font-display text-4xl font-bold leading-tight text-brand-ink sm:text-5xl">
            What we offer at
            <br />
            <span className="text-brand-blue">Fokoremovals</span>
          </h2>
          <p className="max-w-xs text-brand-slate">
            More than 100 homes, offices, and companies have used our services
            during the years.
          </p>
        </div>

        <p className="mt-6 max-w-xl text-brand-slate">
          Trusted experts in home and office relocations, furniture collection
          and timely delivery.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="group overflow-hidden rounded-2xl border border-brand-ink/10 bg-white transition-shadow hover:shadow-xl hover:shadow-brand-blue/10"
            >
              <div className="aspect-gi4/3 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-brand-ink">
                  {service.title}
                </h3>
                <p className="mt-2 text-[15px] text-brand-slate">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {showAllLink && (
          <div className="mt-10 text-right">
            <Link
              to="/service"
              className="inline-flex items-center gap-1 font-semibold text-brand-blue hover:text-brand-blue-dark"
            >
              See All What We Offer →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
