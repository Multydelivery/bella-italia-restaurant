import Link from "next/link";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center bg-gradient-to-r from-red-900 to-red-700 text-white">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=80)',
          }}
        ></div>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-[var(--font-playfair)] font-bold mb-6">
            Welcome to Bella Italia
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100">
            Experience authentic Italian cuisine crafted with love and tradition
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/menu"
              className="bg-white text-red-700 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
            >
              View Our Menu
            </Link>
            <Link
              href="/contact#reservation"
              className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-red-700 transition-colors"
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-[var(--font-playfair)] font-bold text-center mb-4">
            Featured Dishes
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Discover our most beloved Italian specialties, prepared with the finest ingredients
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Dish 1 */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div 
                className="h-64 bg-cover bg-center"
                style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&q=80)',
                }}
              ></div>
              <div className="p-6">
                <h3 className="text-2xl font-[var(--font-playfair)] font-bold mb-2">
                  Spaghetti Carbonara
                </h3>
                <p className="text-gray-600 mb-4">
                  Classic Roman pasta with pancetta, eggs, and pecorino cheese
                </p>
                <p className="text-red-700 font-bold text-xl">$18.99</p>
              </div>
            </div>

            {/* Dish 2 */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div 
                className="h-64 bg-cover bg-center"
                style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=600&q=80)',
                }}
              ></div>
              <div className="p-6">
                <h3 className="text-2xl font-[var(--font-playfair)] font-bold mb-2">
                  Margherita Pizza
                </h3>
                <p className="text-gray-600 mb-4">
                  Fresh mozzarella, basil, and tomato sauce on wood-fired crust
                </p>
                <p className="text-red-700 font-bold text-xl">$16.99</p>
              </div>
            </div>

            {/* Dish 3 */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div 
                className="h-64 bg-cover bg-center"
                style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1592417817038-d13e4a0d7795?w=600&q=80)',
                }}
              ></div>
              <div className="p-6">
                <h3 className="text-2xl font-[var(--font-playfair)] font-bold mb-2">
                  Insalata Caprese
                </h3>
                <p className="text-gray-600 mb-4">
                  Fresh tomatoes, buffalo mozzarella, and basil with olive oil
                </p>
                <p className="text-red-700 font-bold text-xl">$12.99</p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/menu"
              className="inline-block bg-red-700 text-white px-8 py-3 rounded-full font-semibold hover:bg-red-800 transition-colors"
            >
              See Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-[var(--font-playfair)] font-bold mb-6">
                Our Story
              </h2>
              <p className="text-gray-600 mb-4 text-lg leading-relaxed">
                For over 30 years, Bella Italia has been serving authentic Italian cuisine 
                to our beloved community. Our recipes have been passed down through 
                generations, bringing the true taste of Italy to your table.
              </p>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                We believe in using only the freshest ingredients, sourced locally when 
                possible, and imported from Italy when authenticity calls for it.
              </p>
              <Link
                href="/about"
                className="inline-block text-red-700 font-semibold hover:text-red-800 transition-colors"
              >
                Learn More About Us →
              </Link>
            </div>
            <div 
              className="h-96 bg-cover bg-center rounded-lg shadow-lg"
              style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=800&q=80)',
              }}
            ></div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-red-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-[var(--font-playfair)] font-bold mb-6">
            Ready to Experience Italy?
          </h2>
          <p className="text-xl mb-8 text-red-100">
            Reserve your table today and let us take you on a culinary journey to Italy
          </p>
          <Link
            href="/contact#reservation"
            className="inline-block bg-white text-red-700 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
          >
            Make a Reservation
          </Link>
        </div>
      </section>
    </div>
  );
}
