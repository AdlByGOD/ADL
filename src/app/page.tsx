'use client';

import Link from 'next/link';
import { FaCar, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-secondary text-white sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">ADL</h1>
          <div className="flex gap-6">
            <Link href="#services" className="hover:text-primary transition">Services</Link>
            <Link href="#testimonials" className="hover:text-primary transition">Testimonials</Link>
            <Link href="/auth/login" className="btn-primary">Login</Link>
            <Link href="/auth/register" className="btn-outline">Register</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-secondary to-gray-800 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-4">Professional Car Detailing</h2>
          <p className="text-xl mb-8 text-gray-300">Excellence in every shine</p>
          <Link href="/booking" className="inline-block btn-primary text-lg">
            Book Now
          </Link>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12 text-secondary">Our Services</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Service Card 1 */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
              <div className="bg-primary h-32 flex items-center justify-center">
                <FaCar className="text-4xl text-white" />
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold mb-2 text-secondary">Interior Detailing</h4>
                <p className="text-gray-600 mb-4">Deep clean of your car's interior with premium protection</p>
                <p className="text-primary font-bold">KSH 3,500</p>
              </div>
            </div>

            {/* Service Card 2 */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
              <div className="bg-primary h-32 flex items-center justify-center">
                <FaCar className="text-4xl text-white" />
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold mb-2 text-secondary">Exterior Detailing</h4>
                <p className="text-gray-600 mb-4">Professional exterior wash and ceramic coating</p>
                <p className="text-primary font-bold">KSH 5,000</p>
              </div>
            </div>

            {/* Service Card 3 */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
              <div className="bg-primary h-32 flex items-center justify-center">
                <FaCar className="text-4xl text-white" />
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold mb-2 text-secondary">Full Package</h4>
                <p className="text-gray-600 mb-4">Complete interior and exterior detailing</p>
                <p className="text-primary font-bold">KSH 7,500</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12 text-secondary">What Our Clients Say</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-gray-50 p-6 rounded-lg">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => <span key={j} className="text-primary">★</span>)}
                </div>
                <p className="text-gray-700 mb-4">"Excellent service! My car looks brand new. Highly recommend ADL!"</p>
                <p className="font-bold text-secondary">Customer {i}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer className="bg-secondary text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="text-primary font-bold mb-4">Contact</h4>
              <p className="flex items-center gap-2 mb-2"><FaPhone /> +254 700 123 456</p>
            </div>
            <div>
              <h4 className="text-primary font-bold mb-4">Location</h4>
              <p className="flex items-center gap-2"><FaMapMarkerAlt /> Nairobi, Kenya</p>
            </div>
            <div>
              <h4 className="text-primary font-bold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="hover:text-primary transition">Instagram</a>
                <a href="#" className="hover:text-primary transition">Facebook</a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center">
            <p>&copy; 2024 ADL Car Detailing. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
