import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Phone, Car as CarIcon, LogOut, User } from 'lucide-react';
import { dummyBookings } from '../data/dummyData';
import { Booking } from '../types';

export default function Dashboard() {
  const navigate = useNavigate();
  const [bookings] = useState<Booking[]>(dummyBookings);

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (!isAuthenticated) {
      navigate('/');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    navigate('/');
  };

  const handleBookingClick = (bookingId: string) => {
    navigate(`/inspection/${bookingId}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-primary-600 text-white p-4 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">Inspector Portal</h1>
              <p className="text-sm text-primary-100">Today's Inspections</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Calendar className="w-4 h-4" />
          <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
      </div>

      {/* Bookings List */}
      <div className="p-4 space-y-4">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Scheduled Inspections ({bookings.length})
        </h2>

        {bookings.map((booking, index) => (
          <motion.div
            key={booking.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => handleBookingClick(booking.id)}
            className="bg-white rounded-xl shadow-md p-4 cursor-pointer hover:shadow-lg transition-shadow active:scale-[0.98]"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <CarIcon className="w-5 h-5 text-primary-600" />
                  <h3 className="text-lg font-semibold text-gray-800">
                    {booking.vehicleModel}
                  </h3>
                </div>
                <p className="text-sm text-gray-600">{booking.registrationNumber}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                {booking.status.replace('-', ' ').toUpperCase()}
              </span>
            </div>

            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{booking.customerName}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>{booking.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{booking.appointmentTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span className="truncate">{booking.location}</span>
              </div>
            </div>
          </motion.div>
        ))}

        {bookings.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <CarIcon className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p>No inspections scheduled for today</p>
          </div>
        )}
      </div>
    </div>
  );
}

