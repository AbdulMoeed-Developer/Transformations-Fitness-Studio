import { Dumbbell, HeartPulse, Weight, UserCheck, Activity, ShowerHead } from "lucide-react";
import { FACILITIES } from "../config.js";
import Reveal from "./Reveal.jsx";
import Tag from "./Tag.jsx";

// Add any extra lucide icon you use in config.js to this map
const ICONS = { Dumbbell, HeartPulse, Weight, UserCheck, Activity, ShowerHead };

export default function Facilities() {
  return (
    <section id="facilities" className="border-y border-line bg-plate py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal>
          <h2 className="max-w-2xl font-display text-5xl font-extrabold uppercase leading-[0.95] sm:text-6xl">What we offer</h2>
        </Reveal>
        <div className="mt-12 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map((f, i) => {
            const Icon = ICONS[f.icon] || Dumbbell;
            return (
              <Reveal key={f.title} delay={(i % 3) * 70} className="group border-b border-r border-line p-7 transition-colors duration-200 hover:bg-ink">
                <Icon className="text-brass" size={32} strokeWidth={1.6} />
                <h3 className="mt-5 font-display text-2xl font-bold uppercase">{f.title}{f.placeholder && <Tag />}</h3>
                <p className="mt-2 text-steel">{f.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
