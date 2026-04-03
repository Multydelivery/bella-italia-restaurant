export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-r from-red-900 to-red-700 text-white py-20 px-4">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80)',
          }}
        ></div>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-[var(--font-playfair)] font-bold mb-4">
            Our Story
          </h1>
          <p className="text-xl text-red-100">
            A legacy of authentic Italian cuisine spanning three decades
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Origin Story */}
          <div className="mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-12">
              <div 
                className="h-80 bg-cover bg-center rounded-lg shadow-lg"
                style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80)',
                }}
              ></div>
              <div>
                <h2 className="text-3xl md:text-4xl font-[var(--font-playfair)] font-bold mb-6">
                  From Naples to New York
                </h2>
                <p className="text-gray-600 mb-4 text-lg leading-relaxed">
                  In 1994, Giuseppe and Maria Romano left their beloved Naples 
                  with a dream: to share authentic Italian cuisine with the world. 
                  They brought with them recipes passed down through four generations 
                  of their family.
                </p>
                <p className="text-gray-600 text-lg leading-relaxed">
                  What started as a small family-run trattoria has grown into 
                  one of the city's most beloved Italian restaurants, all while 
                  maintaining the warmth and authenticity of that first day.
                </p>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-[var(--font-playfair)] font-bold text-center mb-12">
              Our Philosophy
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6">
                <div className="text-5xl mb-4">🌿</div>
                <h3 className="text-xl font-semibold mb-3">Fresh Ingredients</h3>
                <p className="text-gray-600">
                  We source the finest local produce and import authentic Italian 
                  ingredients to ensure every dish is perfect.
                </p>
              </div>
              <div className="text-center p-6">
                <div className="text-5xl mb-4">👨‍👩‍👧‍👦</div>
                <h3 className="text-xl font-semibold mb-3">Family Tradition</h3>
                <p className="text-gray-600">
                  Our recipes have been perfected over generations, maintaining 
                  the authentic taste of traditional Italian cooking.
                </p>
              </div>
              <div className="text-center p-6">
                <div className="text-5xl mb-4">❤️</div>
                <h3 className="text-xl font-semibold mb-3">Made with Love</h3>
                <p className="text-gray-600">
                  Every dish is prepared with passion and attention to detail, 
                  just like Nonna used to make.
                </p>
              </div>
            </div>
          </div>

          {/* Team */}
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-[var(--font-playfair)] font-bold text-center mb-12">
              Meet Our Team
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gray-50 rounded-lg p-6">
                <div 
                  className="h-48 bg-cover bg-center rounded-lg mb-4"
                  style={{
                    backgroundImage: 'url(https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=600&q=80)',
                  }}
                ></div>
                <h3 className="text-2xl font-semibold mb-2">Chef Marco Romano</h3>
                <p className="text-red-700 mb-3 font-medium">Head Chef</p>
                <p className="text-gray-600">
                  Giuseppe's son, trained in the finest kitchens of Rome and Milan, 
                  bringing innovation while honoring family traditions.
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6">
                <div 
                  className="h-48 bg-cover bg-center rounded-lg mb-4"
                  style={{
                    backgroundImage: 'url(https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?w=600&q=80)',
                  }}
                ></div>
                <h3 className="text-2xl font-semibold mb-2">Sofia Romano</h3>
                <p className="text-red-700 mb-3 font-medium">Pastry Chef</p>
                <p className="text-gray-600">
                  Maria's granddaughter, keeping the family's dessert recipes alive 
                  and creating new delights inspired by Italian tradition.
                </p>
              </div>
            </div>
          </div>

          {/* Visit Info */}
          <div className="bg-red-700 text-white rounded-lg p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-[var(--font-playfair)] font-bold mb-4">
              Come Visit Us
            </h2>
            <p className="text-xl mb-6 text-red-100">
              Experience the warmth of Italian hospitality and the flavors of authentic cuisine
            </p>
            <a
              href="/contact#reservation"
              className="inline-block bg-white text-red-700 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
            >
              Make a Reservation
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
