import { IMAGES, GYM } from "../config.js";
import Reveal from "./Reveal.jsx";
import Button from "./Button.jsx";

export default function About() {
  return (
    <section id="about" className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
      <Reveal className="order-2 lg:order-1">
        <h2 className="font-display text-5xl font-extrabold uppercase leading-[0.95] sm:text-6xl">More than a gym</h2>
        <div className="mt-6 max-w-prose space-y-4 text-lg leading-relaxed text-steel">
          <p>{GYM.name} is built around one idea: steady, honest training. Whether you are lifting for the first time or coming back after a break, the focus is on helping you reach your own goals.</p>
          <p>Choose strength training on its own, or add cardio. Come in early before work, or train late in the evening. The schedule is designed to fit around your day.</p>
        </div>
        <Button href="#facilities" className="mt-8">Explore Our Gym</Button>
      </Reveal>
      <Reveal className="order-1 lg:order-2" delay={100}>
        <img src={IMAGES.about} alt="Members training inside the gym" loading="lazy" className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]" />
      </Reveal>
    </section>
  );
}
