import { Instagram } from "lucide-react";
import { GYM, NAV_LINKS, SOCIALS } from "../config.js";
import { Logo } from "./Navbar.jsx";
import Tag from "./Tag.jsx";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-plate">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-steel">{GYM.description}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-2">
            {NAV_LINKS.map((l) => <li key={l.href}><a href={l.href} className="text-steel hover:text-brass">{l.label}</a></li>)}
          </ul>
        </nav>
        <div className="space-y-2 text-steel">
          <p>{GYM.address}</p>
          <p><a href={GYM.phoneHref} className="hover:text-brass">{GYM.phoneDisplay}</a></p>
          <div className="flex items-center pt-2">
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label} className="hover:text-brass"><Instagram size={24} /></a>
            ))}
            <span className="ml-3">{GYM.instagram.handle}</span>
            {GYM.instagram.placeholder && <Tag />}
          </div>
        </div>
      </div>
      <p className="border-t border-line px-5 py-5 text-center text-sm text-steel">© {new Date().getFullYear()} {GYM.name}. All rights reserved.</p>
    </footer>
  );
}
