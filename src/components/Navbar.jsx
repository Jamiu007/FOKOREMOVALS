import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { business } from "../data/content";

const links = [
  { label: "Home", to: "/" },
  { label: "Contact", to: "/contact" },
  { label: "Service", to: "/service" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) document.body.classList.add("overflow-hidden");
    else document.body.classList.remove("overflow-hidden");
  }, [open]);

  const linkClass = ({ isActive }) =>
    `text-[15px] font-medium transition-colors ${
      isActive ? "text-brand-blue" : "text-brand-ink/70 hover:text-brand-blue"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `block rounded-lg px-3 py-2 text-[15px] font-medium transition-colors ${
      isActive
        ? "bg-brand-cloud text-brand-blue"
        : "text-brand-ink/80 hover:bg-brand-cloud hover:text-brand-blue"
    }`;

  return (
    <header className="fixed top-4 left-1/2 z-50 w-[95%] max-w-4xl -translate-x-1/2">
      <nav className="flex items-center justify-between rounded-2xl bg-white/95 px-5 py-3 shadow-[0_10px_30px_-10px_rgba(11,30,79,0.25)] backdrop-blur">
        <Link to="/" className="flex items-center gap-2">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <circle cx="14" cy="14" r="13" stroke="#1656f5" strokeWidth="2" />
            <circle cx="14" cy="14" r="7.5" stroke="#1656f5" strokeWidth="2" />
            <circle cx="14" cy="14" r="2.5" fill="#1656f5" />
          </svg>
          <span className="font-display text-lg font-bold tracking-tight text-brand-blue">
            {business.brand}
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.label}>
              <NavLink to={link.to} end={link.to === "/"} className={linkClass}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-lg md:hidden"
        >
          <span
            className={`h-0.5 w-5 bg-brand-ink transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span className={`h-0.5 w-5 bg-brand-ink transition-opacity ${open ? "opacity-0" : ""}`} />
          <span
            className={`h-0.5 w-5 bg-brand-ink transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {open && (
        <ul className="mt-2 flex flex-col gap-1 rounded-2xl bg-white p-3 shadow-[0_10px_30px_-10px_rgba(11,30,79,0.25)] md:hidden">
          {links.map((link) => (
            <li key={link.label}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                onClick={() => setOpen(false)}
                className={mobileLinkClass}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
