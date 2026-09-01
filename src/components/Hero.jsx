import { business } from "../data/content";
import ContactForm from "./ContactForm";

const avatars = [
  "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=100&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=100&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=100&auto=format&fit=crop",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-brand-ink pt-32 pb-16"
    >
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1800&auto=format&fit=crop"
          alt="Removal team loading boxes into a van"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-ink/90 via-brand-ink/70 to-brand-ink/40" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="text-white">
          <div className="mb-6 flex items-center gap-3">
            <span className="text-sm font-medium text-white/80">
              Trusted By {business.trustedCount}
            </span>
            <div className="flex -space-x-3">
              {avatars.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  className="h-8 w-8 rounded-full border-2 border-white/70 object-cover"
                  style={{ zIndex: avatars.length - i }}
                />
              ))}
            </div>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
            <span className="text-brand-blue-dark bg-gradient-to-r from-sky-300 to-brand-blue bg-clip-text text-transparent">
              Foko Removals
            </span>{" "}
            — Your Move, Our Mission
          </h1>

          <p className="mt-6 max-w-lg text-lg text-white/80">
            Reliable man &amp; van and removal services, based in Loughborough,
            serving across the UK.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <a href={`tel:${business.phone.replace(/\s/g, "")}`} className="text-lg font-semibold">
                {business.phone}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 6-10 7L2 6" />
                </svg>
              </span>
              <a href={`mailto:${business.email}`} className="text-lg font-semibold">
                {business.email}
              </a>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-white/95 p-8 shadow-2xl backdrop-blur">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
