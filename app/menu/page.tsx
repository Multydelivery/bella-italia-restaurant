export default function MenuPage() {
  const menuSections = [
    {
      title: "Antipasti (Appetizers)",
      items: [
        {
          name: "Bruschetta al Pomodoro",
          description: "Toasted bread with fresh tomatoes, garlic, and basil",
          price: "$8.99",
        },
        {
          name: "Calamari Fritti",
          description: "Crispy fried squid served with marinara sauce",
          price: "$12.99",
        },
        {
          name: "Caprese Salad",
          description: "Fresh mozzarella, tomatoes, and basil with balsamic glaze",
          price: "$10.99",
        },
        {
          name: "Prosciutto e Melone",
          description: "Italian cured ham with fresh cantaloupe",
          price: "$11.99",
        },
      ],
    },
    {
      title: "Pasta",
      items: [
        {
          name: "Spaghetti Carbonara",
          description: "Classic Roman pasta with pancetta, eggs, and pecorino",
          price: "$18.99",
        },
        {
          name: "Fettuccine Alfredo",
          description: "Creamy parmesan sauce with fresh fettuccine",
          price: "$17.99",
        },
        {
          name: "Penne Arrabbiata",
          description: "Spicy tomato sauce with garlic and red chili",
          price: "$16.99",
        },
        {
          name: "Lasagna Bolognese",
          description: "Layers of pasta with meat sauce and béchamel",
          price: "$19.99",
        },
        {
          name: "Ravioli di Ricotta",
          description: "Homemade ricotta and spinach ravioli in sage butter",
          price: "$18.99",
        },
      ],
    },
    {
      title: "Pizza",
      items: [
        {
          name: "Margherita",
          description: "Tomato sauce, mozzarella, and fresh basil",
          price: "$16.99",
        },
        {
          name: "Quattro Formaggi",
          description: "Four cheese blend on our signature crust",
          price: "$18.99",
        },
        {
          name: "Diavola",
          description: "Spicy salami, tomato sauce, and mozzarella",
          price: "$19.99",
        },
        {
          name: "Prosciutto e Rucola",
          description: "Prosciutto, arugula, and parmesan shavings",
          price: "$20.99",
        },
      ],
    },
    {
      title: "Secondi (Main Courses)",
      items: [
        {
          name: "Pollo alla Parmigiana",
          description: "Breaded chicken breast with marinara and mozzarella",
          price: "$22.99",
        },
        {
          name: "Osso Buco",
          description: "Braised veal shanks in rich tomato sauce",
          price: "$32.99",
        },
        {
          name: "Branzino al Forno",
          description: "Oven-roasted sea bass with lemon and herbs",
          price: "$28.99",
        },
        {
          name: "Saltimbocca alla Romana",
          description: "Veal cutlets with prosciutto and sage",
          price: "$26.99",
        },
      ],
    },
    {
      title: "Dolci (Desserts)",
      items: [
        {
          name: "Tiramisu",
          description: "Classic Italian dessert with espresso and mascarpone",
          price: "$8.99",
        },
        {
          name: "Panna Cotta",
          description: "Vanilla cream custard with berry compote",
          price: "$7.99",
        },
        {
          name: "Cannoli Siciliani",
          description: "Crispy shells filled with sweet ricotta cream",
          price: "$8.99",
        },
        {
          name: "Gelato",
          description: "Ask your server for today's flavors",
          price: "$6.99",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-r from-red-900 to-red-700 text-white py-20 px-4">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1200&q=80)',
          }}
        ></div>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-[var(--font-playfair)] font-bold mb-4">
            Our Menu
          </h1>
          <p className="text-xl text-red-100">
            Authentic Italian dishes crafted from traditional recipes
          </p>
        </div>
      </section>

      {/* Menu Sections */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          {menuSections.map((section, idx) => (
            <div key={idx} className="mb-16 last:mb-0">
              <h2 className="text-3xl md:text-4xl font-[var(--font-playfair)] font-bold text-center mb-8 text-gray-900">
                {section.title}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {section.items.map((item, itemIdx) => (
                  <div
                    key={itemIdx}
                    className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">
                        {item.name}
                      </h3>
                      <span className="text-red-700 font-bold ml-4">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-red-700 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-[var(--font-playfair)] font-bold mb-4">
            Ready to Order?
          </h2>
          <p className="text-xl mb-8 text-red-100">
            Make a reservation and experience authentic Italian flavors
          </p>
          <a
            href="/contact#reservation"
            className="inline-block bg-white text-red-700 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
          >
            Reserve Your Table
          </a>
        </div>
      </section>
    </div>
  );
}
