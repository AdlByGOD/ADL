'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number;
  image: string;
  beforeImage?: string;
  afterImage?: string;
}

export default function Services() {
  const router = useRouter();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await fetch('/api/services');
      if (!response.ok) throw new Error('Failed to fetch services');
      const data = await response.json();
      setServices(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error loading services');
    } finally {
      setLoading(false);
    }
  };

  const handleBookNow = (service: Service) => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/auth/login');
    } else {
      router.push('/booking');
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center pt-20">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-secondary mb-4 text-center">Our Services</h1>
        <p className="text-gray-600 text-center mb-12">Professional car detailing tailored to your needs</p>

        {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">{error}</div>}

        <div className="grid md:grid-cols-3 gap-8">
          {services.length === 0 ? (
            <div className="col-span-3 text-center py-12">
              <p className="text-gray-600 mb-4">No services available at the moment</p>
            </div>
          ) : (
            services.map((service) => (
              <div key={service.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                <div className="bg-primary h-40 flex items-center justify-center text-white text-6xl">
                  🚗
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-secondary mb-2">{service.name}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-primary font-bold text-2xl">KSH {service.price}</span>
                    <span className="text-gray-600 text-sm">{service.duration} mins</span>
                  </div>
                  <button
                    onClick={() => handleBookNow(service)}
                    className="w-full btn-primary"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
