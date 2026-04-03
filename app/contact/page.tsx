"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send this data to your backend
    console.log("Reservation submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        date: "",
        time: "",
        guests: "2",
        message: "",
      });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-r from-red-900 to-red-700 text-white py-20 px-4">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=1200&q=80)',
          }}
        ></div>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-[var(--font-playfair)] font-bold mb-4">
            Contact Us
          </h1>
          <p className="text-xl text-red-100">
            We'd love to hear from you and serve you soon
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Location */}
            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
              <div className="text-5xl mb-4">📍</div>
              <h3 className="text-xl font-semibold mb-3">Location</h3>
              <p className="text-gray-600">
                123 Italian Street
                <br />
                New York, NY 10001
              </p>
            </div>

            {/* Phone */}
            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
              <div className="text-5xl mb-4">📞</div>
              <h3 className="text-xl font-semibold mb-3">Phone</h3>
              <p className="text-gray-600">
                <a
                  href="tel:+15551234567"
                  className="hover:text-red-700 transition-colors"
                >
                  (555) 123-4567
                </a>
              </p>
            </div>

            {/* Email */}
            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
              <div className="text-5xl mb-4">✉️</div>
              <h3 className="text-xl font-semibold mb-3">Email</h3>
              <p className="text-gray-600">
                <a
                  href="mailto:info@bellaitalia.com"
                  className="hover:text-red-700 transition-colors"
                >
                  info@bellaitalia.com
                </a>
              </p>
            </div>
          </div>

          {/* Hours */}
          <div className="bg-white p-8 rounded-lg shadow-sm mb-16 max-w-2xl mx-auto">
            <h3 className="text-2xl font-[var(--font-playfair)] font-bold text-center mb-6">
              Opening Hours
            </h3>
            <div className="space-y-3 text-center">
              <div className="flex justify-between max-w-md mx-auto">
                <span className="font-medium">Monday - Thursday</span>
                <span className="text-gray-600">11:00 AM - 10:00 PM</span>
              </div>
              <div className="flex justify-between max-w-md mx-auto">
                <span className="font-medium">Friday - Saturday</span>
                <span className="text-gray-600">11:00 AM - 11:00 PM</span>
              </div>
              <div className="flex justify-between max-w-md mx-auto">
                <span className="font-medium">Sunday</span>
                <span className="text-gray-600">12:00 PM - 9:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reservation Form */}
      <section id="reservation" className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-[var(--font-playfair)] font-bold text-center mb-4">
            Make a Reservation
          </h2>
          <p className="text-center text-gray-600 mb-12">
            Book your table and let us prepare an unforgettable dining experience
          </p>

          {submitted ? (
            <div className="bg-green-50 border border-green-200 text-green-800 px-6 py-4 rounded-lg text-center">
              <p className="text-lg font-semibold">
                ✓ Reservation request received!
              </p>
              <p className="mt-2">
                We'll contact you shortly to confirm your booking.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-700 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-700 focus:border-transparent outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium mb-2"
                  >
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-700 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="guests"
                    className="block text-sm font-medium mb-2"
                  >
                    Number of Guests *
                  </label>
                  <select
                    id="guests"
                    name="guests"
                    required
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-700 focus:border-transparent outline-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                    <option value="9+">9+ Guests</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label
                    htmlFor="date"
                    className="block text-sm font-medium mb-2"
                  >
                    Date *
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-700 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="time"
                    className="block text-sm font-medium mb-2"
                  >
                    Time *
                  </label>
                  <select
                    id="time"
                    name="time"
                    required
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-700 focus:border-transparent outline-none"
                  >
                    <option value="">Select time</option>
                    <option value="11:00">11:00 AM</option>
                    <option value="11:30">11:30 AM</option>
                    <option value="12:00">12:00 PM</option>
                    <option value="12:30">12:30 PM</option>
                    <option value="13:00">1:00 PM</option>
                    <option value="13:30">1:30 PM</option>
                    <option value="14:00">2:00 PM</option>
                    <option value="17:00">5:00 PM</option>
                    <option value="17:30">5:30 PM</option>
                    <option value="18:00">6:00 PM</option>
                    <option value="18:30">6:30 PM</option>
                    <option value="19:00">7:00 PM</option>
                    <option value="19:30">7:30 PM</option>
                    <option value="20:00">8:00 PM</option>
                    <option value="20:30">8:30 PM</option>
                    <option value="21:00">9:00 PM</option>
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                >
                  Special Requests (Optional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Any allergies, dietary requirements, or special occasions?"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-700 focus:border-transparent outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-red-700 text-white py-3 rounded-full font-semibold hover:bg-red-800 transition-colors"
              >
                Request Reservation
              </button>

              <p className="text-sm text-gray-500 text-center mt-4">
                * Required fields. We'll contact you to confirm your reservation.
              </p>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
