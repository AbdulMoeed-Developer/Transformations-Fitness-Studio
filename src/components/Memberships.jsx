import { Check } from "lucide-react";
import { PLANS, REGISTRATION_FEE, waLink } from "../config.js";
import Reveal from "./Reveal.jsx";

const fmt = (n) => `PKR ${n.toLocaleString("en-US")}`;

export default function Memberships() {
  return (
    <section id="membership" className="mx-auto max-w-7xl px-5 py-20 lg:py-28">
      <Reveal>
        <h2 className="font-display text-5xl font-extrabold uppercase leading-[0.95] sm:text-6xl">Membership</h2>
        <p className="mt-4 max-w-xl text-lg text-steel">Two plans, one simple registration fee. Message us on WhatsApp to sign up.</p>
      </Reveal>
      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        <Reveal className="flex flex-col justify-between border border-line p-7">
          <div>
            <h3 className="font-display text-2xl font-bold uppercase">Registration</h3>
            <p className="mt-4 font-display text-5xl font-extrabold">{fmt(REGISTRATION_FEE)}</p>
            <p className="text-steel">one-time, when you join</p>
          </div>
          <p className="mt-6 text-steel">Paid once. Your monthly plan is added on top.</p>
        </Reveal>
        {PLANS.map((p, i) => (
          <Reveal key={p.name} delay={(i + 1) * 80} className={`relative flex flex-col p-7 ${p.popular ? "border-2 border-brass bg-plate" : "border border-line"}`}>
            {p.popular && <span className="absolute -top-3 left-7 bg-brass px-3 py-1 text-sm font-semibold text-ink">Most popular</span>}
            <h3 className="font-display text-2xl font-bold uppercase">{p.name}</h3>
            <p className="mt-4 font-display text-5xl font-extrabold">{fmt(p.price)}</p>
            <p className="text-steel">{p.period}</p>
            <ul className="mt-6 flex-1 space-y-3">
              {p.features.map((f) => (
                <li key={f} className="flex gap-3"><Check size={20} className="mt-0.5 shrink-0 text-brass" />{f}</li>
              ))}
            </ul>
            <a href={waLink(`Hi, I'd like to join the ${p.name} plan.`)} target="_blank" rel="noreferrer"
               className={`mt-8 block py-3.5 text-center font-semibold transition-colors ${p.popular ? "bg-brass text-ink hover:bg-chalk" : "border border-chalk/40 hover:border-brass hover:text-brass"}`}>
              Join {p.name}
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
