import { Radius } from "lucide-react";
import { useState } from "react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: "Accueil", href: "#hero" },
    { label: "À propos", href: "#about" },
    { label: "Menu", href: "#menu" },
    { label: "Galerie", href: "#gallery" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contacte", href: "#contact" },
  ];

  const scrollToSection = (href: string) => {
    setIsMenuOpen(false);
    if (href === "#hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-dark-brown/95 backdrop-blur-sm border-b border-gold/20" style={{border:"0px solid"}}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button onClick={() => scrollToSection("#hero")} className="flex items-center gap-2 font-serif text-2xl font-bold text-gold hover:text-gold/80 transition-colors">
            <span><img src="icon.jfif" alt="" style={{width:"50px",height:"50px",borderRadius:"50%"}}/></span>
            <span>Café Restaurant SunShine</span>
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="text-cream hover:text-gold transition-colors font-medium text-sm uppercase tracking-wide"
              >
                {link.label}
              </button>
            ))}
          </div>
          {/* CTA Button */}
          <button className="hidden md:block px-6 py-2 bg-gold hover:bg-gold/90 text-dark-brown font-semibold rounded-lg transition-all duration-300 text-sm uppercase tracking-wide">
            Reserver
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-cream hover:text-gold transition-colors p-2"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={
                  isMenuOpen
                    ? "M6 18L18 6M6 6l12 12"
                    : "M4 6h16M4 12h16M4 18h16"
                }
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-gold/20">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="block w-full text-left px-4 py-2 text-cream hover:bg-gold/20 rounded-lg transition-colors font-medium text-sm uppercase tracking-wide"
              >
                {link.label}
              </button>
            ))}
            <button className="w-full mt-4 px-4 py-2 bg-gold hover:bg-gold/90 text-dark-brown font-semibold rounded-lg transition-all duration-300 text-sm uppercase tracking-wide">
              Reserve
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
