'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FaSignOutAlt, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

interface Booking {
  id: string;
  service: { name: string };
  user: { firstName: string; lastName: string };
  bookingDate: string;
  status: string;
}

export default function CalendarPage() {
  const router = useRouter();
  const [currentDate, setCurrentDate] = useState(new Date(2024, 6, 1)); // July 2024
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

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/');
  };

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const getBookingsForDay = (day: number) => {
    return bookings.filter((booking) => {
      const bookingDate = new Date(booking.bookingDate);
      return (
        bookingDate.getDate() === day &&
        bookingDate.getMonth() === currentDate.getMonth() &&
        bookingDate.getFullYear() === currentDate.getFullYear()
      );
    });
  };

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const days = [];
  const firstDay = getFirstDayOfMonth(currentDate);
  const daysInMonth = getDaysInMonth(currentDate);

  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-secondary text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">ADL Admin</h1>
          <div className="flex gap-4">
            <Link href="/admin/dashboard" className="hover:text-primary transition">Dashboard</Link>
            <Link href="/admin/bookings" className="hover:text-primary transition">Bookings</Link>
            <Link href="/admin/calendar" className="hover:text-primary transition font-bold">Calendar</Link>
            <button onClick={handleLogout} className="flex items-center gap-2 btn-outline text-sm">
              <FaSignOutAlt /> Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-secondary mb-8">Appointment Calendar</h2>

        {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">{error}</div>}

        <div className="bg-white rounded-lg shadow-lg p-6">
          {/* Month Navigation */}
          <div className="flex justify-between items-center mb-6">
            <button onClick={previousMonth} className="btn-secondary px-3 py-2">
              <FaChevronLeft />
            </button>
            <h3 className="text-2xl font-bold text-secondary">
              {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
            </h3>
            <button onClick={nextMonth} className="btn-secondary px-3 py-2">
              <FaChevronRight />
            </button>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2">
            {/* Day Headers */}
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div key={day} className="bg-secondary text-white p-3 text-center font-bold rounded">
                {day}
              </div>
            ))}

            {/* Calendar Days */}
            {days.map((day, index) => {
              const dayBookings = day ? getBookingsForDay(day) : [];
              return (
                <div
                  key={index}
                  className={`min-h-24 p-2 border border-gray-300 rounded ${
                    day ? 'bg-white' : 'bg-gray-100'
                  }`}
                >
                  {day && (
                    <>
                      <p className="font-bold text-secondary mb-1">{day}</p>
                      <div className="space-y-1">
                        {dayBookings.slice(0, 2).map((booking) => (
                          <div
                            key={booking.id}
                            className="text-xs bg-primary text-white p-1 rounded truncate hover:bg-red-700 cursor-pointer"
                            title={`${booking.user.firstName} ${booking.user.lastName} - ${booking.service.name}`}
                          >
                            {booking.user.firstName}
                          </div>
                        ))}
                        {dayBookings.length > 2 && (
                          <p className="text-xs text-gray-600">+{dayBookings.length - 2} more</p>
                        )}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
