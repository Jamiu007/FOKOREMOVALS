import { jobPosts, whyChooseUs } from "../data/content";

function TruckIllustration() {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="road" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#dbe6ff" />
          <stop offset="1" stopColor="#eef2ff" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill="url(#road)" />
      <path d="M0 150 Q160 100 320 150 L320 200 L0 200 Z" fill="#c7d6ff" />
      <path d="M0 155 Q160 108 320 155" stroke="#fff" strokeWidth="3" strokeDasharray="10 10" fill="none" />
      <g transform="translate(150 60)">
        <rect x="0" y="0" width="80" height="45" rx="4" fill="#f8fafc" stroke="#1656f5" strokeWidth="3" />
        <rect x="-38" y="18" width="42" height="27" rx="4" fill="#1656f5" />
        <rect x="-30" y="24" width="18" height="12" rx="2" fill="#a9c2ff" />
        <circle cx="-18" cy="48" r="9" fill="#0b1e4f" />
        <circle cx="50" cy="48" r="9" fill="#0b1e4f" />
      </g>
    </svg>
  );
}

function CourierIllustration() {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="200" fill="#eef2ff" />
      <circle cx="230" cy="80" r="70" fill="#dbe6ff" />
      <g transform="translate(120 40)">
        <circle cx="40" cy="18" r="18" fill="#f1c27d" />
        <path d="M22 16c0-12 10-20 18-20s18 8 18 20" fill="#0b1e4f" />
        <rect x="10" y="40" width="60" height="70" rx="14" fill="#1656f5" />
        <rect x="18" y="70" width="44" height="34" rx="6" fill="#c99a5b" />
      </g>
    </svg>
  );
}

export default function WhyChoose() {
  const [insured, punctual, care, coverage] = whyChooseUs;

  return (
    <section className="relative bg-brand-cloud py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="max-w-xl font-display text-4xl font-bold leading-tight text-brand-ink sm:text-5xl">
          Why choose <span className="text-brand-blue">Fokoremovals</span>
        </h2>
        <p className="mt-4 max-w-md text-brand-slate">
          Your trusted partner for stress-free moves across the UK.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          <article className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <div className="aspect-[16/10]">
              <TruckIllustration />
            </div>
            <div className="p-6">
              <h3 className="font-display text-xl font-semibold text-brand-ink">
                {insured.title}
              </h3>
              <p className="mt-2 text-[15px] text-brand-slate">{insured.description}</p>
            </div>
          </article>

          <article className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <div className="aspect-[16/10]">
              <CourierIllustration />
            </div>
            <div className="p-6">
              <h3 className="font-display text-xl font-semibold text-brand-ink">
                {punctual.title}
              </h3>
              <p className="mt-2 text-[15px] text-brand-slate">{punctual.description}</p>
            </div>
          </article>

          <article className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm">
            <div className="relative mb-6 h-48">
              {jobPosts.map((job, i) => (
                <div
                  key={job.name}
                  className="absolute left-0 right-0 flex items-center justify-between rounded-xl border border-brand-ink/10 bg-white px-4 py-3 shadow-md"
                  style={{ top: `${i * 26}px`, zIndex: jobPosts.length - i }}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-blue/10 text-sm font-semibold text-brand-blue">
                      {job.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-brand-ink">{job.name}</p>
                      <p className="text-xs text-brand-slate">{job.location}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-brand-blue/10 px-3 py-1 text-xs font-semibold text-brand-blue">
                    {job.tag}
                  </span>
                </div>
              ))}
            </div>
            <h3 className="font-display text-xl font-semibold text-brand-ink">
              Affordable and Flexible Options
            </h3>
            <p className="mt-2 text-[15px] text-brand-slate">
              Choose a plan that fits your schedule and budget without
              compromising on quality.
            </p>
          </article>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:col-span-1">
            <article className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=800&auto=format&fit=crop"
                  alt="Stack of cardboard moving boxes"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-base font-semibold text-brand-ink">
                  {care.title}
                </h3>
                <p className="mt-1.5 text-sm text-brand-slate">{care.description}</p>
              </div>
            </article>

            <article className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop"
                  alt="Map with location pins"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-base font-semibold text-brand-ink">
                  {coverage.title}
                </h3>
                <p className="mt-1.5 text-sm text-brand-slate">{coverage.description}</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
