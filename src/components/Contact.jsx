import { MapPin, Phone, MessageCircle, Clock } from "lucide-react";
import { GYM, HOURS, waLink } from "../config.js";
import Reveal from "./Reveal.jsx";
import Button from "./Button.jsx";

export default function Contact() {
  const rows = [
    { icon: MapPin, label: "Address", body: <>{GYM.address}<br /><span className="text-steel">Plus code: {GYM.plusCode}</span></> },
    { icon: Phone, label: "Phone", body: <a className="hover:text-brass" href={GYM.phoneHref}>{GYM.phoneDisplay}</a> },
    { icon: MessageCircle, label: "WhatsApp", body: <a className="hover:text-brass" href={waLink()} target="_blank" rel="noreferrer">Message us on WhatsApp</a> },
    { icon: Clock, label: "Hours", body: HOURS.map((h) => <p key={h.days}>{h.days}: {h.times.join(" and ")}</p>) },
  ];
  return (
    <section id="contact" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-2 lg:py-28">
      <Reveal>
        <h2 className="font-display text-5xl font-extrabold uppercase leading-[0.95] sm:text-6xl">Visit us</h2>
        <dl className="mt-8 space-y-6">
          {rows.map(({ icon: Icon, label, body }) => (
            <div key={label} className="flex gap-4">
              <Icon className="mt-1 shrink-0 text-brass" size={24} />
              <div><dt className="text-sm text-steel">{label}</dt><dd className="text-lg">{body}</dd></div>
            </div>
          ))}
        </dl>
        <Button href={GYM.directions} target="_blank" rel="noreferrer" className="mt-8">Get Directions</Button>
      </Reveal>
      <Reveal delay={100}>
        <iframe title={`Map showing ${GYM.name}`} src={GYM.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          className="h-80 w-full border border-line [filter:grayscale(1)_invert(.9)_contrast(.9)] lg:h-full lg:min-h-[420px]" />
      </Reveal>
    </section>
  );
}
