import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, MapPin, Phone, Car, User, Play } from 'lucide-react';
import { dummyBookings } from '../data/dummyData';
import { Booking } from '../types';

export default function InspectionDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [booking, setBooking] = useState<Booking | null>(null);

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (!isAuthenticated) {
      navigate('/');
      return;
    }

    const found = dummyBookings.find(b => b.id === id);
    setBooking(found || null);
  }, [id, navigate]);

  const handleStartInspection = () => {
    navigate(`/inspection/${id}/live`);
  };

  if (!booking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Booking not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-6">
      {/* Header */}
      <div className="bg-primary-600 text-white p-4">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => navigate('/dashboard')}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-semibold">Inspection Details</h1>
        </div>
      </div>

      {/* Vehicle Info Card */}
      <div className="p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-md p-6 mb-4"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center">
              <Car className="w-8 h-8 text-primary-600" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-800">{booking.vehicleModel}</h2>
              <p className="text-gray-600">{booking.registrationNumber}</p>
              <p className="text-sm text-gray-500">Year: {booking.vehicleYear}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-gray-700">
              <User className="w-5 h-5 text-primary-600" />
              <div>
                <p className="font-medium">{booking.customerName}</p>
                <p className="text-sm text-gray-500">Customer</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-gray-700">
              <Phone className="w-5 h-5 text-primary-600" />
              <div>
                <p className="font-medium">{booking.phone}</p>
                <p className="text-sm text-gray-500">Contact</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-gray-700">
              <Clock className="w-5 h-5 text-primary-600" />
              <div>
                <p className="font-medium">{booking.appointmentTime}</p>
                <p className="text-sm text-gray-500">Appointment Time</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-gray-700">
              <MapPin className="w-5 h-5 text-primary-600" />
              <div>
                <p className="font-medium">{booking.location}</p>
                <p className="text-sm text-gray-500">Location</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-gray-700">
              <Calendar className="w-5 h-5 text-primary-600" />
              <div>
                <p className="font-medium">{new Date().toLocaleDateString()}</p>
                <p className="text-sm text-gray-500">Inspection Date</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Start Inspection Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleStartInspection}
          className="w-full bg-primary-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:bg-primary-700 transition-colors flex items-center justify-center gap-3"
        >
          <Play className="w-6 h-6" />
          Start Inspection
        </motion.button>
      </div>
    </div>
  );
}

