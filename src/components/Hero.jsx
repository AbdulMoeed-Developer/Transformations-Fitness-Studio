import { ChevronDown } from "lucide-react";
import { GYM, IMAGES, waLink } from "../config.js";
import Button from "./Button.jsx";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-end overflow-hidden">
      <img src={IMAGES.hero} alt="Weights and barbells inside a gym" className="absolute inset-0 h-full w-full object-cover object-center" fetchpriority="high" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/50" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-28 pt-32 sm:pb-32">
        <p className="hero-in mb-4 font-semibold text-brass" style={{ animationDelay: ".05s" }}>{GYM.name} · Multi Gardens B-17, Islamabad</p>
        <h1 className="hero-in font-display text-[3.6rem] font-extrabold uppercase leading-[0.88] sm:text-8xl lg:text-[9.5rem]" style={{ animationDelay: ".15s" }}>
          Build your<br />strongest self.
        </h1>
        <p className="hero-in mt-6 max-w-md text-lg text-chalk/80 sm:text-xl" style={{ animationDelay: ".3s" }}>{GYM.tagline}</p>
        <div className="hero-in mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: ".45s" }}>
          <Button href={waLink()} target="_blank" rel="noreferrer">Start Your Journey</Button>
          <Button href="#membership" variant="outline">View Memberships</Button>
        </div>
      </div>
      <a href="#quick-info" aria-label="Scroll down" className="absolute bottom-6 left-1/2 -translate-x-1/2 text-chalk/60 hover:text-brass">
        <ChevronDown size={28} className="animate-bounce [animation-duration:2.4s]" />
      </a>
    </section>
  );
}
