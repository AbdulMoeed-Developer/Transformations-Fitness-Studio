import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { GYM, LOGO, NAV_LINKS, waLink } from "../config.js";

export function Logo() {
  return (
    <a href="#home" className="flex items-center gap-3" aria-label={`${GYM.name} home`}>
      {LOGO.logoImage ? (
        <img src={LOGO.logoImage} alt={`${GYM.name} logo`} className="h-9 w-auto" />
      ) : (
        <span className="flex h-9 w-9 items-center justify-center bg-brass font-display text-2xl font-extrabold text-ink">{LOGO.mark}</span>
      )}
      <span className="font-display text-xl font-bold uppercase leading-none tracking-wide sm:text-2xl">
        Transformations<span className="hidden text-steel sm:inline"> Fitness Studio</span>
      </span>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? "bg-ink/95 backdrop-blur border-b border-line" : "bg-transparent"}`}>
      <nav aria-label="Main" className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-300 ${scrolled ? "h-14" : "h-20"}`}>
        <Logo />
        <ul className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}><a href={l.href} className="text-[15px] font-medium text-chalk/80 transition-colors hover:text-brass">{l.label}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a href={waLink()} target="_blank" rel="noreferrer" className="hidden bg-brass px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-chalk sm:inline-block">Join Now</a>
          <button className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-line bg-ink px-5 pb-6 pt-2 lg:hidden">
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block border-b border-line py-4 font-display text-2xl font-semibold uppercase">{l.label}</a>
              </li>
            ))}
          </ul>
          <a href={waLink()} target="_blank" rel="noreferrer" className="mt-5 block bg-brass py-3.5 text-center font-semibold text-ink">Join Now</a>
        </div>
      )}
    </header>
  );
}
