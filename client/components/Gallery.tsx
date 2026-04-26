import { useState } from "react";

const galleryImages = [
  {
    id: 1,
    src: "images/9hwa5.png",
    alt: "Interior ambiance",
    title: "Intimate Dining",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=600&fit=crop",
    alt: "Traditional décor",
    title: "Traditional Moroccan Décor",
  },
  {
    id: 3,
    src: "images/9hwa2.png",
    alt: "Dish presentation",
    title: "Our Signature Dishes",
  },
  {
    id: 4,
    src: "images/9hwa3.png",
    alt: "Cozy seating",
    title: "Comfortable Seating",
  },
  {
    id: 5,
    src: "images/9hwa4.png",
    alt: "Beverage service",
    title: "Traditional Beverages",
  },
  {
    id: 6,
    src: "images/9hwa6.png",
    alt: "Café atmosphere",
    title: "Welcoming Atmosphere",
  },
];

export default function Gallery() {
  const [selectedImageId, setSelectedImageId] = useState<number | null>(null);
  const selectedImage = galleryImages.find((img) => img.id === selectedImageId);

  return (
    <section id="gallery" className="py-20 md:py-32 bg-cream">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block px-4 py-2 rounded-full bg-gold/10 border border-gold/30 mb-6">
            <p className="text-gold text-sm font-semibold tracking-widest uppercase">
              Visual Tour
            </p>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-dark-brown mb-6">
            Gallery
          </h2>
          <p className="text-dark-brown/60 max-w-2xl mx-auto text-lg">
            Explore the charm and elegance of our café through images
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className="relative overflow-hidden rounded-lg shadow-lg cursor-pointer group h-72 animate-slide-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => setSelectedImageId(image.id)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-brown/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <h3 className="font-semibold text-white text-lg">
                    {image.title}
                  </h3>
                </div>
              </div>

              {/* Expand icon */}
              <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6.5A2.5 2.5 0 004 8.5v10A2.5 2.5 0 006.5 21h10a2.5 2.5 0 002.5-2.5V14m-4-5l6-6m0 0l-1.5 1.5M16 5l1.5-1.5"
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-dark-brown/90 z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImageId(null)}
        >
          <div
            className="relative max-w-4xl w-full animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedImageId(null)}
              className="absolute -top-8 -right-8 md:top-4 md:right-4 text-cream hover:text-gold transition-colors text-3xl"
            >
              ✕
            </button>

            {/* Image */}
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="w-full rounded-lg shadow-2xl max-h-96 md:max-h-full object-cover"
            />

            {/* Title */}
            <div className="mt-6 text-center">
              <h3 className="font-serif text-2xl font-bold text-cream">
                {selectedImage.title}
              </h3>
            </div>

            {/* Navigation */}
            <div className="mt-6 flex justify-center gap-4">
              <button
                onClick={() => {
                  const currentIndex = galleryImages.findIndex(
                    (img) => img.id === selectedImageId
                  );
                  const prevImage =
                    galleryImages[
                      (currentIndex - 1 + galleryImages.length) %
                        galleryImages.length
                    ];
                  setSelectedImageId(prevImage.id);
                }}
                className="px-6 py-2 bg-gold/20 hover:bg-gold/40 text-cream rounded-lg transition-colors"
              >
                ← Previous
              </button>
              <button
                onClick={() => {
                  const currentIndex = galleryImages.findIndex(
                    (img) => img.id === selectedImageId
                  );
                  const nextImage =
                    galleryImages[(currentIndex + 1) % galleryImages.length];
                  setSelectedImageId(nextImage.id);
                }}
                className="px-6 py-2 bg-gold/20 hover:bg-gold/40 text-cream rounded-lg transition-colors"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
