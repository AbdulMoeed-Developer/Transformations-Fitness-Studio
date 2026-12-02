import { Clock, Layers, BadgeDollarSign, MapPin } from "lucide-react";
import { REASONS } from "../config.js";
import Reveal from "./Reveal.jsx";

const ICONS = { Clock, Layers, BadgeDollarSign, MapPin };

export default function WhyChooseUs() {
  return (
    <section className="border-y border-line bg-plate py-20 lg:py-28" aria-labelledby="why-title">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <h2 id="why-title" className="font-display text-5xl font-extrabold uppercase leading-[0.95] sm:text-6xl">Why train with us</h2>
        </Reveal>
        <div className="divide-y divide-line border-y border-line">
          {REASONS.map((r) => {
            const Icon = ICONS[r.icon] || Clock;
            return (
              <Reveal key={r.title} className="flex gap-5 py-6">
                <Icon className="mt-1 shrink-0 text-brass" size={28} strokeWidth={1.6} />
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase">{r.title}</h3>
                  <p className="mt-1 text-steel">{r.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
