import { business } from "../data/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-ink py-8 text-center">
      <p className="text-sm text-white/60">
        © {year} {business.brand} Technology. All rights reserved.
      </p>
    </footer>
  );
}
