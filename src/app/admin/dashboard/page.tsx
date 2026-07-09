'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FaSignOutAlt, FaCalendar, FaUsers, FaMoneyBill, FaClock } from 'react-icons/fa';

interface Stats {
  totalBookings: number;
  totalRevenue: number;
  totalUsers: number;
  pendingBookings: number;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState<Stats | null>(null);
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

      const statsResponse = await fetch('/api/admin/stats', {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!statsResponse.ok) throw new Error('Failed to fetch stats');
      const data = await statsResponse.json();
      setStats(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error loading dashboard');
    } finally {
      setLoading(false);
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
            <Link href="/admin/dashboard" className="hover:text-primary transition font-bold">Dashboard</Link>
            <Link href="/admin/bookings" className="hover:text-primary transition">Bookings</Link>
            <Link href="/admin/services" className="hover:text-primary transition">Services</Link>
            <button onClick={handleLogout} className="flex items-center gap-2 btn-outline text-sm">
              <FaSignOutAlt /> Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-secondary mb-8">Dashboard</h2>

        {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">{error}</div>}

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Bookings</p>
                <p className="text-3xl font-bold text-secondary">{stats?.totalBookings}</p>
              </div>
              <FaCalendar className="text-4xl text-primary opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Revenue</p>
                <p className="text-3xl font-bold text-primary">KSH {stats?.totalRevenue?.toLocaleString()}</p>
              </div>
              <FaMoneyBill className="text-4xl text-primary opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Users</p>
                <p className="text-3xl font-bold text-secondary">{stats?.totalUsers}</p>
              </div>
              <FaUsers className="text-4xl text-primary opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Pending Bookings</p>
                <p className="text-3xl font-bold text-secondary">{stats?.pendingBookings}</p>
              </div>
              <FaClock className="text-4xl text-primary opacity-20" />
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <Link href="/admin/bookings" className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-secondary mb-2">Manage Bookings</h3>
            <p className="text-gray-600">View and update booking statuses</p>
          </Link>
          <Link href="/admin/services" className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-secondary mb-2">Manage Services</h3>
            <p className="text-gray-600">Add, edit, or delete services</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
