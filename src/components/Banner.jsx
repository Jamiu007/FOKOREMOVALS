export default function Banner() {
  return (
    <section className="relative h-[60vh] min-h-[380px] w-full overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1600518464441-9154a4dea21b?q=80&w=1800&auto=format&fit=crop"
        alt="Removal van packed and ready for a move"
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/50 via-transparent to-transparent" />
    </section>
  );
}
