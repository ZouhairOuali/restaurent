export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-brown text-cream">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <h3 className="font-serif text-xl font-bold text-gold mb-4">
              Café Fès
            </h3>
            <p className="text-cream/70 text-sm leading-relaxed">
              Cuisine et hospitalité marocaines authentiques au cœur de l'ancienne médina de Fès.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-gold mb-4">Liens rapides</h4>
            <ul className="space-y-2 text-sm">
              {["About Us", "Menu", "Gallery", "Testimonials", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <button className="text-cream/70 hover:text-gold transition-colors">
                      {link}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-gold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-cream/70">
              <li>
                <a
                  href="tel:+212535624818"
                  className="hover:text-gold transition-colors"
                >
                  +212 5 35 62 48 18
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@cafefes.com"
                  className="hover:text-gold transition-colors"
                >
                  contact@gmail.com
                </a>
              </li>
              <li className="text-cream/60">
                42 Rue Sidi Bouaazza
                <br />
                Fès 30000, Morocco
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-gold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              {[
                { icon: "f", label: "Facebook" },
                { icon: "i", label: "Instagram" },
                { icon: "t", label: "Twitter" },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-gold/20 hover:bg-gold/40 flex items-center justify-center text-cream hover:text-gold transition-all duration-300"
                >
                  <span className="font-bold">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gold/20 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between text-sm text-cream/60">
            <p>
              &copy; {currentYear} Café Fès. All rights reserved. Celebrating
              Moroccan Heritage.
            </p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-gold transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-gold transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
