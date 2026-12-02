import { waLink, GYM } from "../config.js";
import Reveal from "./Reveal.jsx";
import Button from "./Button.jsx";

export default function CTA() {
  return (
    <section className="bg-brass text-ink">
      <Reveal className="mx-auto max-w-7xl px-5 py-20 lg:py-28">
        <h2 className="font-display text-6xl font-extrabold uppercase leading-[0.9] sm:text-8xl">Ready to start?</h2>
        <p className="mt-5 text-xl font-medium">Your stronger self starts today.</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a href={waLink()} target="_blank" rel="noreferrer" className="inline-flex justify-center bg-ink px-6 py-3.5 font-semibold text-chalk transition-colors hover:bg-plate">Start Your Membership</a>
          <a href={GYM.phoneHref} className="inline-flex justify-center border border-ink px-6 py-3.5 font-semibold transition-colors hover:bg-ink hover:text-chalk">Contact Us</a>
        </div>
      </Reveal>
    </section>
  );
}
