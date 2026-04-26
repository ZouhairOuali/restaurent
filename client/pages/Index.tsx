import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Location from "@/components/Location";
import Footer from "@/components/Footer";

export default function Index() {
  return (
    <div className="min-h-screen bg-cream">
      <Navigation />
      <div id="hero">
        <Hero />
      </div>
      <About />
      <Menu />
      <Gallery />
      <Testimonials />
      <Location />
      <Footer />
    </div>
  );
}
