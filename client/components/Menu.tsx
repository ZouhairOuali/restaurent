const menuItems = [
  {
    category: "Signature Tagines",
    items: [
      {
        name: "Tajine d'agneau aux pruneaux",
        description:
          "Tender lamb slow-cooked with dried prunes, almonds, and warm spices",
        price: "280 DH",
        icon: "🍖",
      },
      {
        name: "Tajine de poulet aux olives",
        description:
          "Succulent chicken with preserved lemons and cracked green olives",
        price: "240 DH",
        icon: "🍗",
      },
      {
        name: "Tajine de légumes",
        description:
          "Seasonal vegetables with chickpeas, apricots, and aromatic spices",
        price: "180 DH",
        icon: "🥘",
      },
      {
        name: "Tajine de poisson aux herbes",
        description:
          "Fresh fish with tomatoes, cilantro, and Mediterranean herbs",
        price: "300 DH",
        icon: "🐟",
      },
    ],
  },
  {
    category: "Traditional Dishes",
    items: [
      {
        name: "Couscous Royal",
        description:
          "Fluffy couscous with seven vegetables, meat, and chickpeas",
        price: "260 DH",
        icon: "🍲",
      },
      {
        name: "Pastilla",
        description:
          "Crispy phyllo pastry with spiced meat, almonds, and egg",
        price: "220 DH",
        icon: "🥐",
      },
      {
        name: "Harira",
        description:
          "Rich tomato and lentil soup with lamb and aromatic spices",
        price: "120 DH",
        icon: "🥣",
      },
      {
        name: "Kefta Mkaouara",
        description: "Ground meat with tomato sauce, onions, and fresh herbs",
        price: "200 DH",
        icon: "🍝",
      },
    ],
  },
  {
    category: "Beverages",
    items: [
      {
        name: "Traditional Mint Tea",
        description: "Freshly brewed green tea with fresh mint and sugar",
        price: "40 DH",
        icon: "🫖☕",
      },
      {
        name: "Moroccan Coffee",
        description: "Strong espresso with a hint of cinnamon and cardamom",
        price: "50 DH",
        icon: "☕",
      },
      {
        name: "Almond Milk",
        description:
          "Creamy almond milk with almonds, sugar, and rose water",
        price: "60 DH",
        icon: "🥛",
      },
      {
        name: "Orange Juice",
        description: "Fresh-squeezed orange juice from local orchards",
        price: "45 DH",
        icon: "🍊",
      },
    ],
  },
];

export default function Menu() {
  return (
    <section id="menu" className="py-20 md:py-32 bg-beige/20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block px-4 py-2 rounded-full bg-gold/10 border border-gold/30 mb-6">
            <p className="text-gold text-sm font-semibold tracking-widest uppercase">
              Our Offerings
            </p>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-dark-brown mb-6">
            Culinary Journey
          </h2>
          <p className="text-dark-brown/60 max-w-2xl mx-auto text-lg">
            Discover our carefully crafted menu featuring authentic Moroccan
            flavors and contemporary interpretations
          </p>
        </div>

        {/* Menu Categories */}
        <div className="space-y-16">
          {menuItems.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="animate-slide-in-up"
              style={{ animationDelay: `${categoryIndex * 100}ms` }}
            >
              <h3 className="font-serif text-3xl font-bold text-dark-brown mb-8 pb-4 border-b-2 border-gold/30">
                {category.category}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.items.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition-shadow duration-300 border border-beige/30"
                  >
                    <div className="flex items-start gap-4">
                      <span className="text-4xl">{item.icon}</span>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-semibold text-dark-brown text-lg">
                            {item.name}
                          </h4>
                          <span className="text-gold font-bold ml-2">
                            {item.price}
                          </span>
                        </div>
                        <p className="text-dark-brown/60 text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
