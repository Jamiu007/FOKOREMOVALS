export default function About() {
  return (
    <section className="bg-gradient-to-r from-brand-blue to-brand-blue-dark py-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl text-white">
          <h2 className="font-display text-4xl font-bold sm:text-5xl">About Us</h2>
          <p className="mt-6 text-lg text-white/85">
            At Foko Removals, we're all about making your move smooth and
            stress-free. Whether it's a single item, full house, or office
            relocation — we've got you covered with a friendly team, fair
            prices, and full insurance for peace of mind.
          </p>
        </div>
        <p className="whitespace-nowrap text-lg font-semibold text-white/90">
          Reliable, Fast &amp; Timely
        </p>
      </div>
    </section>
  );
}
