'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaCar, FaPhone, FaMapMarkerAlt, FaFacebook, FaInstagram } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-secondary text-white mt-20">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-4">ADL</h3>
            <p className="text-gray-300">Professional car detailing services in Nairobi</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-primary font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/" className="hover:text-primary transition">Home</Link></li>
              <li><Link href="/services" className="hover:text-primary transition">Services</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition">Contact</Link></li>
              <li><Link href="/dashboard" className="hover:text-primary transition">Dashboard</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-primary font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-center gap-2"><FaPhone className="text-primary" /> +254 700 123 456</li>
              <li className="flex items-center gap-2"><FaMapMarkerAlt className="text-primary" /> Nairobi, Kenya</li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-primary font-bold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="text-2xl hover:text-primary transition"><FaFacebook /></a>
              <a href="#" className="text-2xl hover:text-primary transition"><FaInstagram /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-gray-300">
          <p>&copy; 2024 ADL Car Detailing. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
