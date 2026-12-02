import { Clock, MapPin, Dumbbell, Wallet } from "lucide-react";
import { PLANS, GYM } from "../config.js";
import Reveal from "./Reveal.jsx";

const lowest = Math.min(...PLANS.map((p) => p.price));
const items = [
  { icon: Clock, label: "Hours", value: "Mon–Sat 6–9 AM & 2 PM–12 AM", sub: "Sunday 2–10 PM" },
  { icon: MapPin, label: "Location", value: "Multi Gardens B-17", sub: "Islamabad" },
  { icon: Dumbbell, label: "Training", value: "Strength & Cardio", sub: "Choose one or both" },
  { icon: Wallet, label: "Membership", value: `From PKR ${lowest.toLocaleString()}/month`, sub: "Plus one-time registration" },
];

export default function QuickInfo() {
  return (
    <section id="quick-info" aria-label="Quick information" className="border-b border-line bg-plate">
      <Reveal className="mx-auto grid max-w-7xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, label, value, sub }) => (
          <div key={label} className="flex gap-4 border-b border-line px-5 py-7 last:border-b-0 sm:odd:border-r lg:border-b-0 lg:border-r lg:last:border-r-0">
            <Icon className="mt-1 shrink-0 text-brass" size={24} />
            <div>
              <p className="text-sm text-steel">{label}</p>
              <p className="font-display text-xl font-semibold leading-tight">{value}</p>
              <p className="text-sm text-steel">{sub}</p>
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
