// ============================================================
//  EDIT THIS FILE to customise the site for any gym.
//  Items marked  placeholder: true  show a small "Placeholder"
//  tag on the page until you confirm them and remove the flag.
// ============================================================

// 1) WhatsApp — digits only, country code first, no "+" or spaces
export const WHATSAPP_NUMBER = "923315725728";
export const WHATSAPP_MESSAGE = "Hi, I'd like to know more about your gym memberships.";
export const waLink = (msg = WHATSAPP_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

// Set to false before showing the final site to hide all "Placeholder" tags
export const SHOW_PLACEHOLDER_TAGS = true;

// 2) Gym details
export const GYM = {
  name: "Transformations Fitness Studio",
  tagline: "Train harder. Get stronger. Become better.",
  description:
    "A neighbourhood gym in Multi Gardens B-17, Islamabad, with strength and cardio training and long opening hours.",
  address: "MR 1A, Block B, Multi Gardens B-17, Islamabad, Pakistan",
  plusCode: "MRQP+GX Islamabad",
  phoneDisplay: "+92 331 5725728",
  phoneHref: "tel:+923315725728",
  instagram: { handle: "@your_gym_handle", url: "https://instagram.com/", placeholder: true },
  // Google Maps embed + directions (uses the gym's plus code)
  mapEmbed: "https://www.google.com/maps?q=MRQP%2BGX+Islamabad&output=embed",
  directions: "https://www.google.com/maps/search/?api=1&query=MRQP%2BGX+Islamabad",
};

// 3) Logo — text mark by default. To use an image, put it in /public and set logoImage: "/logo.png"
export const LOGO = { logoImage: null, mark: "T" };

// 4) Opening hours (shown in Contact + Quick Info)
export const HOURS = [
  { days: "Monday – Saturday", times: ["6:00 AM – 9:00 AM", "2:00 PM – 12:00 AM"] },
  { days: "Sunday", times: ["2:00 PM – 10:00 PM"] },
];

// 5) Navigation
export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Facilities", href: "#facilities" },
  { label: "Membership", href: "#membership" },
  { label: "Contact", href: "#contact" },
];

// 6) Images — Unsplash placeholders. Replace with photos of the real gym (put them in /public/images and use "/images/x.jpg")
const u = (id, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;
export const IMAGES = {
  hero: u("photo-1534438327276-14e5300c3a48", 2000),
  about: u("photo-1517836357463-d25dfeac3438", 1200),
};
export const GALLERY = [
  { src: u("photo-1534438327276-14e5300c3a48"), alt: "Barbell and weight plates on a gym floor", span: "col-span-2 row-span-2" },
  { src: u("photo-1571019613454-1cb2f99b2d8b"), alt: "Athlete training with a barbell", span: "" },
  { src: u("photo-1540497077202-7c8a3999166f"), alt: "Person lifting dumbbells", span: "row-span-2" },
  { src: u("photo-1581009146145-b5ef050c2e1e"), alt: "Gym interior with training equipment", span: "" },
  { src: u("photo-1517836357463-d25dfeac3438"), alt: "Training session in a gym", span: "col-span-2" },
  { src: u("photo-1583454110551-21f2fa2afe61"), alt: "Cardio equipment in a gym", span: "" },
];

// 7) Facilities — icon names come from lucide-react (see Facilities.jsx map)
export const FACILITIES = [
  { icon: "Dumbbell", title: "Strength Training", text: "Build muscle and power with a dedicated strength programme." },
  { icon: "HeartPulse", title: "Cardio", text: "Improve stamina and burn calories with cardio training." },
  { icon: "Weight", title: "Free Weights", text: "Dumbbells and barbells for core lifts.", placeholder: true },
  { icon: "UserCheck", title: "Personal Training", text: "One-to-one coaching. Confirm availability with the owner.", placeholder: true },
  { icon: "Activity", title: "Functional Training", text: "Mobility and conditioning work. Confirm with the owner.", placeholder: true },
  { icon: "ShowerHead", title: "Changing Area", text: "Changing and locker facilities. Confirm with the owner.", placeholder: true },
];

// 8) Membership — prices are numbers in PKR
export const REGISTRATION_FEE = 2000;
export const PLANS = [
  {
    name: "Strength Only",
    price: 4500,
    period: "per month",
    features: ["Full access to strength training", "Open 6 days a week", "Flexible morning and evening sessions"],
    popular: false,
  },
  {
    name: "Strength & Cardio",
    price: 5500,
    period: "per month",
    features: ["Strength and cardio training", "Open 6 days a week", "Flexible morning and evening sessions", "Best choice for overall fitness"],
    popular: true,
  },
];

// 9) Why choose us — all drawn from the details provided
export const REASONS = [
  { icon: "Clock", title: "Long opening hours", text: "Train early in the morning or late into the night, Monday to Saturday." },
  { icon: "Layers", title: "Pick what you need", text: "Strength only, or strength with cardio. Pay for the training you will actually use." },
  { icon: "BadgeDollarSign", title: "Clear pricing", text: "One registration fee and a fixed monthly fee. No surprises." },
  { icon: "MapPin", title: "Easy to find", text: "Inside Multi Gardens B-17, Islamabad, with directions one tap away." },
];

// 10) Footer social links
export const SOCIALS = [{ label: "Instagram", url: GYM.instagram.url }];
