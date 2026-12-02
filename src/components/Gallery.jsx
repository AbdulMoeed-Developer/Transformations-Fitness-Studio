import { GALLERY } from "../config.js";
import Reveal from "./Reveal.jsx";

export default function Gallery() {
  return (
    <section id="gallery" className="mx-auto max-w-7xl px-5 py-20 lg:py-28">
      <Reveal>
        <h2 className="font-display text-5xl font-extrabold uppercase leading-[0.95] sm:text-6xl">Inside the gym</h2>
      </Reveal>
      <Reveal className="mt-10 grid auto-rows-[130px] grid-cols-2 gap-2 sm:auto-rows-[170px] md:grid-cols-4 md:gap-3 lg:auto-rows-[200px]">
        {GALLERY.map((g) => (
          <figure key={g.src + g.alt} className={`overflow-hidden ${g.span}`}>
            <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
          </figure>
        ))}
      </Reveal>
    </section>
  );
}
