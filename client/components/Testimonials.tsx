const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    location: "United States",
    text: "An absolutely magical experience! The tagine was perfectly spiced, and the mint tea felt like sipping pure authenticity. The ambiance transported us straight to Morocco.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Ahmed Hassan",
    location: "Morocco",
    text: "بصفتي مغربياً، لا بد لي أن أقول إن هذا المقهى يجسد حقاً جوهر تراثنا الغذائي. فالوصفات التقليدية وكرم الضيافة فيه على أكمل وجه.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Emma Wilson",
    location: "France",
    text: "Un service exceptionnel associé à une cuisine extraordinaire. Chaque détail, de la décoration à la présentation des plats, témoigne d'une grande attention et d'un profond respect de la culture. À recommander vivement !",
    rating: 4,
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
  },
  {
    id: 4,
    name: "Marco Rossi",
    location: "Italy",
    text: "A true hidden gem in the heart of the medina. The royal couscous was divine, and the staff welcomed us as if we were part of the family. We can't wait to go back!",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-32 bg-beige/20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block px-4 py-2 rounded-full bg-gold/10 border border-gold/30 mb-6">
            <p className="text-gold text-sm font-semibold tracking-widest uppercase">
              Avis des clients
            </p>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-dark-brown mb-6">
            Ce que disent nos clients
          </h2>
          <p className="text-dark-brown/60 max-w-2xl mx-auto text-lg">
            Écoutez les témoignages de ceux qui ont vécu la magie de notre café.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-beige/30 animate-slide-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-gold fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-dark-brown/70 text-lg mb-6 italic leading-relaxed">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-gold/30"
                />
                <div>
                  <h4 className="font-semibold text-dark-brown">
                    {testimonial.name}
                  </h4>
                  <p className="text-dark-brown/50 text-sm">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-dark-brown/60 text-lg mb-6">
            Rejoignez des milliers de clients satisfaits
          </p>
          <button className="px-8 py-4 bg-gold hover:bg-gold/90 text-dark-brown font-semibold rounded-lg transition-all duration-300 hover:shadow-2xl hover:shadow-gold/50 transform hover:scale-105 uppercase tracking-wide">
            Partagez votre expérience
          </button>
        </div>
      </div>
    </section>
  );
}
