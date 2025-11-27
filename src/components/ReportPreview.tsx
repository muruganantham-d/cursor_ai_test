import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Download, Share2 } from 'lucide-react';
import { dummyBookings } from '../data/dummyData';
import { InspectionData } from '../types';
import { initialInspectionData } from '../data/dummyData';

export default function ReportPreview() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [inspectionData, setInspectionData] = useState<InspectionData>(initialInspectionData);
  const booking = dummyBookings.find(b => b.id === id);

  useEffect(() => {
    // Load inspection data from localStorage
    const stored = localStorage.getItem(`inspection_${id}`);
    if (stored) {
      try {
        setInspectionData(JSON.parse(stored));
      } catch (e) {
        console.error('Error loading inspection data:', e);
      }
    }
  }, [id]);

  const handleSubmit = () => {
    localStorage.setItem(`inspection_${id}_submitted`, 'true');
    navigate(`/inspection/${id}/success`);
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
      <div className="bg-white border-b shadow-sm sticky top-0 z-10">
        <div className="p-4 flex items-center justify-between">
          <button
            onClick={() => navigate(`/inspection/${id}/live`)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-semibold">Inspection Report</h1>
          <div className="w-9" /> {/* Spacer */}
        </div>
      </div>

      {/* Report Content */}
      <div className="p-4 space-y-4">
        {/* Vehicle Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-md p-6"
        >
          <h2 className="text-2xl font-bold mb-4">Vehicle Information</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Model</p>
              <p className="font-semibold">{booking.vehicleModel}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Year</p>
              <p className="font-semibold">{booking.vehicleYear}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Registration</p>
              <p className="font-semibold">{booking.registrationNumber}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Customer</p>
              <p className="font-semibold">{booking.customerName}</p>
            </div>
          </div>
        </motion.div>

        {/* Exterior Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-md p-6"
        >
          <h2 className="text-xl font-bold mb-4">Exterior Inspection</h2>
          {inspectionData.exterior.photos.length > 0 && (
            <div className="grid grid-cols-3 gap-2 mb-4">
              {inspectionData.exterior.photos.slice(0, 9).map((photo) => (
                <img
                  key={photo.id}
                  src={photo.url}
                  alt="Exterior"
                  className="w-full aspect-square object-cover rounded-lg"
                />
              ))}
            </div>
          )}
          {inspectionData.exterior.damages.length > 0 && (
            <div className="mt-4">
              <h3 className="font-semibold mb-2">Damages Identified:</h3>
              <div className="space-y-2">
                {inspectionData.exterior.damages.map((damage) => (
                  <div key={damage.id} className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <span className="font-medium capitalize">{damage.type.replace('-', ' ')}</span>
                    <span className="text-gray-600"> - {damage.location}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Interior Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-md p-6"
        >
          <h2 className="text-xl font-bold mb-4">Interior Inspection</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Odometer</p>
              <p className="font-semibold">{inspectionData.interior.odometer || 'N/A'} km</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Seats Condition</p>
              <p className="font-semibold capitalize">{inspectionData.interior.seats || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Dashboard</p>
              <p className="font-semibold capitalize">{inspectionData.interior.dashboard || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">AC</p>
              <p className="font-semibold capitalize">{inspectionData.interior.ac || 'N/A'}</p>
            </div>
          </div>
        </motion.div>

        {/* Engine Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl shadow-md p-6"
        >
          <h2 className="text-xl font-bold mb-4">Engine & Underbody</h2>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-500">Oil Condition</p>
              <p className="font-semibold capitalize">{inspectionData.engine.oilCondition || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Leakage Detected</p>
              <p className="font-semibold">
                {inspectionData.engine.leakage ? (
                  <span className="text-red-600">Yes</span>
                ) : (
                  <span className="text-green-600">No</span>
                )}
              </p>
            </div>
            {inspectionData.engine.notes && (
              <div>
                <p className="text-sm text-gray-500">Notes</p>
                <p className="text-gray-700">{inspectionData.engine.notes}</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Tires Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl shadow-md p-6"
        >
          <h2 className="text-xl font-bold mb-4">Tires & Brakes</h2>
          <div className="grid grid-cols-2 gap-4 mb-4">
            {Object.entries(inspectionData.tires).map(([key, tire]) => (
              <div key={key}>
                <p className="text-sm text-gray-500 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                <p className="font-semibold">{tire.treadDepth || 0} mm</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Front Brakes</p>
              <p className="font-semibold capitalize">{inspectionData.brakes.front || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Rear Brakes</p>
              <p className="font-semibold capitalize">{inspectionData.brakes.rear || 'N/A'}</p>
            </div>
          </div>
        </motion.div>

        {/* Test Drive Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl shadow-md p-6"
        >
          <h2 className="text-xl font-bold mb-4">Test Drive</h2>
          <div className="space-y-2">
            {Object.entries(inspectionData.testDrive).map(([key, checked]) => (
              <div key={key} className="flex items-center justify-between">
                <span className="capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                {checked ? (
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                ) : (
                  <span className="text-gray-400">—</span>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* OBD Section */}
        {inspectionData.obd.connected && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-xl shadow-md p-6"
          >
            <h2 className="text-xl font-bold mb-4">OBD-II Scan Results</h2>
            <div className="space-y-2">
              {inspectionData.obd.errorCodes.map((code, index) => (
                <div key={index} className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <span className="font-mono font-semibold text-red-600">{code}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Documents Section */}
        {(inspectionData.documents.rc || inspectionData.documents.insurance || inspectionData.documents.puc) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-white rounded-xl shadow-md p-6"
          >
            <h2 className="text-xl font-bold mb-4">Documents</h2>
            <div className="space-y-3">
              {inspectionData.documents.rc && (
                <div>
                  <p className="text-sm text-gray-500 mb-2">RC Certificate</p>
                  <img src={inspectionData.documents.rc.url} alt="RC" className="w-full max-w-xs rounded-lg border" />
                </div>
              )}
              {inspectionData.documents.insurance && (
                <div>
                  <p className="text-sm text-gray-500 mb-2">Insurance</p>
                  <img src={inspectionData.documents.insurance.url} alt="Insurance" className="w-full max-w-xs rounded-lg border" />
                </div>
              )}
              {inspectionData.documents.puc && (
                <div>
                  <p className="text-sm text-gray-500 mb-2">PUC</p>
                  <img src={inspectionData.documents.puc.url} alt="PUC" className="w-full max-w-xs rounded-lg border" />
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Notes Section */}
        {(inspectionData.notes || inspectionData.voiceNotes.length > 0) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-white rounded-xl shadow-md p-6"
          >
            <h2 className="text-xl font-bold mb-4">Additional Notes</h2>
            {inspectionData.notes && (
              <p className="text-gray-700 mb-4">{inspectionData.notes}</p>
            )}
            {inspectionData.voiceNotes.length > 0 && (
              <div className="space-y-2">
                {inspectionData.voiceNotes.map((note: string, index: number) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg text-sm text-gray-700">
                    {note}
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
            <Download className="w-5 h-5" />
            Download PDF
          </button>
          <button className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
            <Share2 className="w-5 h-5" />
            Share
          </button>
        </div>
      </div>

      {/* Submit Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 shadow-2xl">
        <button
          onClick={handleSubmit}
          className="w-full bg-primary-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:bg-primary-700 transition-colors"
        >
          Submit Inspection Report
        </button>
      </div>
    </div>
  );
}

