import { useState } from "react";

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-dark-brown">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1600&h=900&fit=crop")',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-brown/70 via-dark-brown/50 to-dark-brown/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 md:px-8 max-w-3xl mx-auto animate-fade-in">
        <div className="mb-6">
          <div style={{marginTop:"30px"}} className="inline-block px-4 py-2 rounded-full bg-gold/20 border border-gold/30 mb-6 animate-slide-in-up">
            <p className="text-gold text-sm font-semibold tracking-widest uppercase" >
             Bienvenue à Fès
            </p>
          </div>
        </div>

        <h1 className="font-serif text-5xl md:text-7xl font-bold text-cream mb-6 leading-tight animate-slide-in-up" style={{marginTop:"-40px"}}>
          Découvrez le goût authentique de Fès.
        </h1>

        <p className="text-xl md:text-2xl text-beige mb-10 font-light animate-slide-in-up">
          Là où l'hospitalité marocaine traditionnelle rencontre l'élégance moderne au cœur de l'ancienne médina.
        </p>

        {/* CTA Button */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-in-up">
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-8 py-4 md:px-10 md:py-5 bg-gold hover:bg-gold/90 text-dark-brown font-semibold rounded-lg transition-all duration-300 hover:shadow-2xl hover:shadow-gold/50 transform hover:scale-105 uppercase tracking-wide text-sm md:text-base"
          >
            Réserver une table :
          </button>
          <button
            onClick={() => {
              const menuSection = document.getElementById("menu");
              menuSection?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-4 md:px-10 md:py-5 border-2 border-cream text-cream hover:bg-cream/10 font-semibold rounded-lg transition-all duration-300 uppercase tracking-wide text-sm md:text-base"
          >
            Explorer le menu
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
        <svg
          className="w-6 h-6 text-cream"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>

      {/* Reservation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-dark-brown/80 z-50 flex items-center justify-center p-4">
          <div className="bg-cream rounded-lg shadow-2xl max-w-md w-full p-8 animate-scale-in">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-serif text-3xl font-bold text-dark-brown">
                Réserver une Table
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-dark-brown/50 hover:text-dark-brown text-2xl">
                  ✕
              </button>
            </div>

            <form className="space-y-4">
              <div>
                <label className="block text-dark-brown font-semibold mb-2">
                  Nome
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full px-4 py-3 border border-beige/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
                />
              </div>

              <div>
                <label className="block text-dark-brown font-semibold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 border border-beige/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
                />
              </div>

              <div>
                <label className="block text-dark-brown font-semibold mb-2">
                  Date et heure
                </label>
                <input
                  type="datetime-local"
                  className="w-full px-4 py-3 border border-beige/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
                />
              </div>

              <div>
                <label className="block text-dark-brown font-semibold mb-2">
                  Les invités
                </label>
                <select className="w-full px-4 py-3 border border-beige/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold">
                  <option>2 invités</option>
                  <option>3 invités</option>
                  <option>4 invités</option>
                  <option>5 invités</option>
                  <option>6+ invités</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full mt-6 px-6 py-3 bg-gold hover:bg-gold/90 text-dark-brown font-semibold rounded-lg transition-all duration-300 uppercase tracking-wide"
              >
                Confirmer la réservation
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
