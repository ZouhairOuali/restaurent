import { useState } from "react";

const openingHours = [
  { day: "Monday - Friday", time: "10:00 AM - 11:00 PM" },
  { day: "Saturday", time: "11:00 AM - 12:00 AM" },
  { day: "Sunday", time: "11:00 AM - 11:00 PM" },
  { day: "Public Holidays", time: "12:00 PM - 10:00 PM" },
];

const contactInfo = [
  { icon: "📍", label: "Address", value: "42 Rue Sidi Bouaazza, Fès 30000, Morocco" },
  { icon: "📞", label: "Phone", value: "+212 5 35 62 48 18" },
  { icon: "✉️", label: "Email", value: "contact@cafefes.com" },
];

export default function Location() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-cream">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block px-4 py-2 rounded-full bg-gold/10 border border-gold/30 mb-6">
            <p className="text-gold text-sm font-semibold tracking-widest uppercase">
              Find Us
            </p>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-dark-brown mb-6">
            Location & Contact
          </h2>
          <p className="text-dark-brown/60 max-w-2xl mx-auto text-lg">
            Visit us in the heart of the ancient Medina or reach out with any
            questions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Contact Info & Hours */}
          <div className="space-y-8">
            {/* Contact Information */}
            <div className="space-y-6">
              <h3 className="font-serif text-2xl font-bold text-dark-brown mb-6">
                Get in Touch
              </h3>

              {contactInfo.map((info, index) => (
                <div key={index} className="flex gap-4 animate-slide-in-up">
                  <div className="text-3xl">{info.icon}</div>
                  <div>
                    <h4 className="font-semibold text-dark-brown mb-1">
                      {info.label}
                    </h4>
                    <p className="text-dark-brown/60">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Opening Hours */}
            <div className="bg-gradient-to-br from-gold/10 to-beige/20 rounded-lg p-8 border border-gold/20">
              <h3 className="font-serif text-2xl font-bold text-dark-brown mb-6">
                Opening Hours
              </h3>
              <div className="space-y-4">
                {openingHours.map((schedule, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center pb-3 border-b border-gold/20 last:border-b-0"
                  >
                    <span className="text-dark-brown font-medium">
                      {schedule.day}
                    </span>
                    <span className="text-dark-brown/60">{schedule.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-dark-brown font-semibold mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 border border-beige/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 bg-white"
                />
              </div>

              <div>
                <label className="block text-dark-brown font-semibold mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 border border-beige/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 bg-white"
                />
              </div>

              <div>
                <label className="block text-dark-brown font-semibold mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  placeholder="How can we help?"
                  className="w-full px-4 py-3 border border-beige/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 bg-white"
                />
              </div>

              <div>
                <label className="block text-dark-brown font-semibold mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Your message..."
                  className="w-full px-4 py-3 border border-beige/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 bg-white resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-4 bg-gold hover:bg-gold/90 text-dark-brown font-semibold rounded-lg transition-all duration-300 hover:shadow-2xl hover:shadow-gold/50 transform hover:scale-105 uppercase tracking-wide"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16 rounded-lg overflow-hidden shadow-xl">
          <iframe
            title="Café Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3319.9483843046337!2d-5.00343!3d34.0625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc0b0b0b0b0b0b0b%3A0x0!2sF%C3%A8s%2C%20Morocco!5e0!3m2!1sen!2s!4v1234567890"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
