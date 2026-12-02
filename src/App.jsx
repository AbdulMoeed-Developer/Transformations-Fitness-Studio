import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import QuickInfo from "./components/QuickInfo.jsx";
import About from "./components/About.jsx";
import Facilities from "./components/Facilities.jsx";
import Memberships from "./components/Memberships.jsx";
import WhyChooseUs from "./components/WhyChooseUs.jsx";
import Gallery from "./components/Gallery.jsx";
import CTA from "./components/CTA.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <QuickInfo />
        <About />
        <Facilities />
        <Memberships />
        <WhyChooseUs />
        <Gallery />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
