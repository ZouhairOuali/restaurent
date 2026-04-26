export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-cream">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="order-2 md:order-1">
            <div className="relative rounded-lg overflow-hidden shadow-2xl h-96 md:h-[500px]">
              <img
                src="images/9hwa7.png"
                alt="Our café"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-brown/30 to-transparent" />
            </div>

            {/* Decorative pattern */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-gold/30 rounded-lg" />
          </div>

          {/* Content */}
          <div className="order-1 md:order-2">
            <div className="inline-block px-4 py-2 rounded-full bg-gold/10 border border-gold/30 mb-6">
              <p className="text-gold text-sm font-semibold tracking-widest uppercase">
                Notre histoire
              </p>
            </div>

            <h2 className="font-serif text-4xl md:text-5xl font-bold text-dark-brown mb-6">
              
            </h2>

            <p className="text-dark-brown/70 text-lg mb-6 leading-relaxed">
              Niché au cœur de la médina historique de Fès, notre café est un havre de paix où les traditions séculaires rencontrent l'élégance contemporaine. Depuis son ouverture, nous nous attachons à préserver les saveurs authentiques de la cuisine marocaine tout en offrant un espace convivial aux habitants et aux voyageurs.
            </p>

            <p className="text-dark-brown/70 text-lg mb-8 leading-relaxed">
              Nos grands chefs préparent chaque plat avec un soin méticuleux, en utilisant des recettes ancestrales transmises de génération en génération. De nos tajines emblématiques à notre thé à la menthe rafraîchissant, chaque plat raconte une histoire d'hospitalité marocaine et d'excellence culinaire.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-dark-brown text-2xl mb-2">
                  10+
                </h3>
                <p className="text-dark-brown/60">Years of Excellence</p>
              </div>
              <div>
                <h3 className="font-semibold text-dark-brown text-2xl mb-2">
                  5000+
                </h3>
                <p className="text-dark-brown/60">Happy Guests</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
