'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FaSignOutAlt } from 'react-icons/fa';

interface Booking {
  id: string;
  service: { name: string; price: number };
  user: { firstName: string; lastName: string; email: string; phone: string };
  bookingDate: string;
  status: string;
  paymentStatus: string;
  amount: number;
}

export default function AdminBookings() {
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    checkAdminAndFetch();
  }, [router]);

  const checkAdminAndFetch = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/auth/login');
      return;
    }

    try {
      const adminResponse = await fetch('/api/admin/verify', {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!adminResponse.ok) {
        router.push('/');
        return;
      }

      fetchBookings(token);
    } catch (err) {
      setError('Failed to verify admin access');
    }
  };

  const fetchBookings = async (token: string) => {
    try {
      const response = await fetch('/api/admin/bookings', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error('Failed to fetch bookings');
      const data = await response.json();
      setBookings(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error loading bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateBooking = async (bookingId: string, status: string, paymentStatus: string) => {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
      const response = await fetch('/api/admin/bookings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ bookingId, status, paymentStatus }),
      });
      if (!response.ok) throw new Error('Failed to update booking');
      fetchBookings(token);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error updating booking');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/');
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-secondary text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">ADL Admin</h1>
          <div className="flex gap-4">
            <Link href="/admin/dashboard" className="hover:text-primary transition">Dashboard</Link>
            <Link href="/admin/bookings" className="hover:text-primary transition font-bold">Bookings</Link>
            <Link href="/admin/services" className="hover:text-primary transition">Services</Link>
            <button onClick={handleLogout} className="flex items-center gap-2 btn-outline text-sm">
              <FaSignOutAlt /> Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-secondary mb-8">Manage Bookings</h2>

        {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">{error}</div>}

        {bookings.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <p className="text-gray-600">No bookings yet</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-secondary text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Date</th>
                  <th className="px-6 py-4 text-left">Client</th>
                  <th className="px-6 py-4 text-left">Service</th>
                  <th className="px-6 py-4 text-left">Amount</th>
                  <th className="px-6 py-4 text-left">Status</th>
                  <th className="px-6 py-4 text-left">Payment</th>
                  <th className="px-6 py-4 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4">{new Date(booking.bookingDate).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-bold">{booking.user.firstName} {booking.user.lastName}</p>
                        <p className="text-sm text-gray-600">{booking.user.phone}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">{booking.service.name}</td>
                    <td className="px-6 py-4 font-bold text-primary">KSH {booking.amount}</td>
                    <td className="px-6 py-4">
                      <select
                        value={booking.status}
                        onChange={(e) => handleUpdateBooking(booking.id, e.target.value, booking.paymentStatus)}
                        className="px-2 py-1 border border-gray-300 rounded focus:outline-none focus:border-primary"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={booking.paymentStatus}
                        onChange={(e) => handleUpdateBooking(booking.id, booking.status, e.target.value)}
                        className="px-2 py-1 border border-gray-300 rounded focus:outline-none focus:border-primary"
                      >
                        <option value="unpaid">Unpaid</option>
                        <option value="paid">Paid</option>
                        <option value="failed">Failed</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-primary hover:text-red-700 font-bold">View Details</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
