import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Camera, CheckCircle2, Circle, Upload, Mic, Save } from 'lucide-react';
import { InspectionData, Photo, Damage } from '../types';
import { initialInspectionData, exteriorPhotoPositions, damageTypes } from '../data/dummyData';
import { dummyBookings } from '../data/dummyData';

export default function LiveInspection() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [inspectionData, setInspectionData] = useState<InspectionData>({
    ...initialInspectionData,
    bookingId: id || ''
  });
  const [isRecording, setIsRecording] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('exterior');
  const [isSyncing, setIsSyncing] = useState(false);

  const booking = dummyBookings.find(b => b.id === id);

  // Load inspection data from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(`inspection_${id}`);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setInspectionData(parsed);
      } catch (e) {
        console.error('Error loading inspection data:', e);
      }
    }
  }, [id]);

  // Save inspection data to localStorage whenever it changes
  useEffect(() => {
    if (inspectionData.bookingId) {
      localStorage.setItem(`inspection_${id}`, JSON.stringify(inspectionData));
    }
  }, [inspectionData, id]);

  // Simulate auto-save and sync
  useEffect(() => {
    const syncInterval = setInterval(() => {
      setIsSyncing(true);
      // Save to localStorage during sync
      if (inspectionData.bookingId) {
        localStorage.setItem(`inspection_${id}`, JSON.stringify(inspectionData));
      }
      setTimeout(() => setIsSyncing(false), 1000);
    }, 5000);

    return () => clearInterval(syncInterval);
  }, [inspectionData, id]);

  // Calculate progress
  useEffect(() => {
    let completed = 0;
    let total = 0;

    // Exterior photos
    total += exteriorPhotoPositions.length;
    completed += inspectionData.exterior.photos.length;

    // Exterior damages
    total += 1;
    if (inspectionData.exterior.damages.length > 0) completed += 1;

    // Interior
    total += 5;
    if (inspectionData.interior.odometer > 0) completed += 1;
    if (inspectionData.interior.seats) completed += 1;
    if (inspectionData.interior.dashboard) completed += 1;
    if (inspectionData.interior.ac) completed += 1;
    if (inspectionData.interior.infotainment) completed += 1;

    // Engine
    total += 3;
    if (inspectionData.engine.oilCondition) completed += 1;
    if (inspectionData.engine.photos.length > 0) completed += 1;
    if (inspectionData.engine.notes) completed += 1;

    // Tires
    total += 4;
    Object.values(inspectionData.tires).forEach(tire => {
      if (tire.treadDepth > 0) completed += 1;
    });

    // Test Drive
    total += 5;
    Object.values(inspectionData.testDrive).forEach(checked => {
      if (checked) completed += 1;
    });

    // OBD
    total += 1;
    if (inspectionData.obd.connected) completed += 1;

    // Documents
    total += 3;
    if (inspectionData.documents.rc) completed += 1;
    if (inspectionData.documents.insurance) completed += 1;
    if (inspectionData.documents.puc) completed += 1;

    const progress = Math.round((completed / total) * 100);
    setInspectionData(prev => ({ ...prev, progress }));
  }, [inspectionData]);

  const addPhoto = (section: string, position?: string) => {
    const newPhoto: Photo = {
      id: Date.now().toString(),
      url: `https://via.placeholder.com/400x300?text=${position || 'Photo'}`,
      section,
      timestamp: new Date()
    };

    if (section === 'exterior') {
      setInspectionData(prev => ({
        ...prev,
        exterior: {
          ...prev.exterior,
          photos: [...prev.exterior.photos, newPhoto]
        }
      }));
    } else if (section === 'interior') {
      setInspectionData(prev => ({
        ...prev,
        interior: {
          ...prev.interior,
          photos: [...prev.interior.photos, newPhoto]
        }
      }));
    } else if (section === 'engine') {
      setInspectionData(prev => ({
        ...prev,
        engine: {
          ...prev.engine,
          photos: [...prev.engine.photos, newPhoto]
        }
      }));
    }
  };

  const addDamage = (type: Damage['type'], location: string) => {
    const newDamage: Damage = {
      id: Date.now().toString(),
      type,
      location,
      severity: 'minor',
      notes: ''
    };
    setInspectionData(prev => ({
      ...prev,
      exterior: {
        ...prev.exterior,
        damages: [...prev.exterior.damages, newDamage]
      }
    }));
  };

  const handleSubmit = () => {
    setInspectionData(prev => ({ ...prev, submitted: true }));
    navigate(`/inspection/${id}/report`);
  };

  const sections = [
    { id: 'exterior', label: 'Exterior', icon: '🚗' },
    { id: 'interior', label: 'Interior', icon: '🪑' },
    { id: 'engine', label: 'Engine', icon: '⚙️' },
    { id: 'tires', label: 'Tires & Brakes', icon: '🛞' },
    { id: 'testdrive', label: 'Test Drive', icon: '🚙' },
    { id: 'obd', label: 'OBD Scan', icon: '🔌' },
    { id: 'documents', label: 'Documents', icon: '📄' },
    { id: 'notes', label: 'Notes', icon: '📝' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header with Sync Indicator */}
      <div className="bg-primary-600 text-white p-4 sticky top-0 z-10 shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(`/inspection/${id}`)}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-lg font-semibold">Live Inspection</h1>
              <p className="text-xs text-primary-100">{booking?.vehicleModel}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {isSyncing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-1 text-xs bg-white/20 px-2 py-1 rounded-full"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-3 h-3 border-2 border-white border-t-transparent rounded-full"
                />
                <span>Syncing...</span>
              </motion.div>
            )}
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-3">
          <div className="flex items-center justify-between text-xs mb-1">
            <span>Progress</span>
            <span>{inspectionData.progress}%</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${inspectionData.progress}%` }}
              transition={{ duration: 0.5 }}
              className="bg-white h-2 rounded-full"
            />
          </div>
        </div>
      </div>

      {/* Section Navigation */}
      <div className="bg-white px-4 py-3 border-b sticky top-[112px] z-10 overflow-x-auto">
        <div className="flex gap-2">
          {sections.map(section => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                activeSection === section.id
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span className="mr-1">{section.icon}</span>
              {section.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <AnimatePresence mode="wait">
          {activeSection === 'exterior' && (
            <ExteriorSection
              key="exterior"
              data={inspectionData}
              onAddPhoto={addPhoto}
              onAddDamage={addDamage}
              setData={setInspectionData}
            />
          )}
          {activeSection === 'interior' && (
            <InteriorSection
              key="interior"
              data={inspectionData}
              onAddPhoto={addPhoto}
              setData={setInspectionData}
            />
          )}
          {activeSection === 'engine' && (
            <EngineSection
              key="engine"
              data={inspectionData}
              onAddPhoto={addPhoto}
              setData={setInspectionData}
            />
          )}
          {activeSection === 'tires' && (
            <TiresSection
              key="tires"
              data={inspectionData}
              onAddPhoto={addPhoto}
              setData={setInspectionData}
            />
          )}
          {activeSection === 'testdrive' && (
            <TestDriveSection
              key="testdrive"
              data={inspectionData}
              setData={setInspectionData}
            />
          )}
          {activeSection === 'obd' && (
            <OBDSection
              key="obd"
              data={inspectionData}
              setData={setInspectionData}
            />
          )}
          {activeSection === 'documents' && (
            <DocumentsSection
              key="documents"
              data={inspectionData}
              setData={setInspectionData}
            />
          )}
          {activeSection === 'notes' && (
            <NotesSection
              key="notes"
              data={inspectionData}
              isRecording={isRecording}
              setIsRecording={setIsRecording}
              setData={setInspectionData}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Submit Button */}
      {inspectionData.progress >= 70 && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 shadow-2xl"
        >
          <button
            onClick={handleSubmit}
            className="w-full bg-green-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
          >
            <Save className="w-6 h-6" />
            Submit Inspection Report
          </button>
        </motion.div>
      )}
    </div>
  );
}

// Exterior Section Component
function ExteriorSection({ data, onAddPhoto, onAddDamage, setData }: any) {
  const [selectedDamageType, setSelectedDamageType] = useState<Damage['type'] | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div className="bg-white rounded-xl shadow-md p-4">
        <h2 className="text-xl font-bold mb-4">360° Exterior Photos (36 Points)</h2>
        <div className="grid grid-cols-3 gap-3">
          {exteriorPhotoPositions.map((position, index) => {
            const photo = data.exterior.photos.find((p: Photo) => p.url.includes(position.substring(0, 10)));
            return (
              <div
                key={index}
                className="aspect-square rounded-lg overflow-hidden bg-gray-100 border-2 border-dashed border-gray-300 relative"
              >
                {photo ? (
                  <img src={photo.url} alt={position} className="w-full h-full object-cover" />
                ) : (
                  <button
                    onClick={() => onAddPhoto('exterior', position)}
                    className="w-full h-full flex flex-col items-center justify-center gap-2 text-gray-500 hover:bg-gray-50 transition-colors"
                  >
                    <Camera className="w-6 h-6" />
                    <span className="text-xs text-center px-1">{position}</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-4">
        <h2 className="text-xl font-bold mb-4">Damage Marking</h2>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {damageTypes.map(type => (
            <button
              key={type.id}
              onClick={() => setSelectedDamageType(type.id as Damage['type'])}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedDamageType === type.id
                  ? `${type.color} ring-2 ring-primary-500`
                  : type.color
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>

        {selectedDamageType && (
          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-2">Select location on vehicle:</p>
            <div className="grid grid-cols-2 gap-2">
              {['Front', 'Rear', 'Left Side', 'Right Side', 'Roof', 'Bumper'].map(location => (
                <button
                  key={location}
                  onClick={() => {
                    onAddDamage(selectedDamageType, location);
                    setSelectedDamageType(null);
                  }}
                  className="px-4 py-2 bg-gray-100 rounded-lg text-sm hover:bg-gray-200 transition-colors"
                >
                  {location}
                </button>
              ))}
            </div>
          </div>
        )}

        {data.exterior.damages.length > 0 && (
          <div className="space-y-2">
            <h3 className="font-semibold">Marked Damages:</h3>
            {data.exterior.damages.map((damage: Damage) => (
              <div key={damage.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <span className="font-medium">{damageTypes.find(d => d.id === damage.type)?.label}</span>
                  <span className="text-gray-600"> - {damage.location}</span>
                </div>
                <button
                  onClick={() => {
                    setData((prev: InspectionData) => ({
                      ...prev,
                      exterior: {
                        ...prev.exterior,
                        damages: prev.exterior.damages.filter((d: Damage) => d.id !== damage.id)
                      }
                    }));
                  }}
                  className="text-red-500 hover:text-red-700"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

// Interior Section Component
function InteriorSection({ data, onAddPhoto, setData }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-4"
    >
      <div className="bg-white rounded-xl shadow-md p-4">
        <h2 className="text-xl font-bold mb-4">Interior Photos</h2>
        <div className="grid grid-cols-2 gap-3 mb-4">
          {['Dashboard', 'Seats', 'AC Vents', 'Infotainment', 'Steering', 'Door Panels'].map(item => (
            <button
              key={item}
              onClick={() => onAddPhoto('interior', item)}
              className="aspect-video rounded-lg bg-gray-100 border-2 border-dashed border-gray-300 flex flex-col items-center justify-center gap-2 hover:bg-gray-50 transition-colors"
            >
              <Camera className="w-6 h-6 text-gray-400" />
              <span className="text-sm text-gray-600">{item}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-4">
        <h2 className="text-xl font-bold mb-4">Interior Condition</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Odometer Reading (km)</label>
            <input
              type="number"
              value={data.interior.odometer || ''}
              onChange={(e) => setData((prev: InspectionData) => ({
                ...prev,
                interior: { ...prev.interior, odometer: parseInt(e.target.value) || 0 }
              }))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="Enter odometer reading"
            />
          </div>

          {['Seats', 'Dashboard', 'AC', 'Infotainment'].map(item => (
            <div key={item}>
              <label className="block text-sm font-medium mb-2">{item} Condition</label>
              <select
                value={data.interior[item.toLowerCase()] || ''}
                onChange={(e) => setData((prev: InspectionData) => ({
                  ...prev,
                  interior: { ...prev.interior, [item.toLowerCase()]: e.target.value }
                }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              >
                <option value="">Select condition</option>
                <option value="excellent">Excellent</option>
                <option value="good">Good</option>
                <option value="fair">Fair</option>
                <option value="poor">Poor</option>
              </select>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// Engine Section Component
function EngineSection({ data, onAddPhoto, setData }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-4"
    >
      <div className="bg-white rounded-xl shadow-md p-4">
        <h2 className="text-xl font-bold mb-4">Engine Bay Photos</h2>
        <div className="grid grid-cols-2 gap-3">
          {['Engine Overall', 'Oil Cap', 'Coolant', 'Battery'].map(item => (
            <button
              key={item}
              onClick={() => onAddPhoto('engine', item)}
              className="aspect-video rounded-lg bg-gray-100 border-2 border-dashed border-gray-300 flex flex-col items-center justify-center gap-2 hover:bg-gray-50 transition-colors"
            >
              <Camera className="w-6 h-6 text-gray-400" />
              <span className="text-sm text-gray-600">{item}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-4">
        <h2 className="text-xl font-bold mb-4">Engine Condition</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Oil Condition</label>
            <select
              value={data.engine.oilCondition}
              onChange={(e) => setData((prev: InspectionData) => ({
                ...prev,
                engine: { ...prev.engine, oilCondition: e.target.value }
              }))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            >
              <option value="">Select condition</option>
              <option value="clean">Clean</option>
              <option value="dirty">Dirty</option>
              <option value="very-dirty">Very Dirty</option>
              <option value="needs-change">Needs Change</option>
            </select>
          </div>

          <div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={data.engine.leakage}
                onChange={(e) => setData((prev: InspectionData) => ({
                  ...prev,
                  engine: { ...prev.engine, leakage: e.target.checked }
                }))}
                className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
              />
              <span className="text-sm font-medium">Oil/Water Leakage Detected</span>
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Additional Notes</label>
            <textarea
              value={data.engine.notes}
              onChange={(e) => setData((prev: InspectionData) => ({
                ...prev,
                engine: { ...prev.engine, notes: e.target.value }
              }))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              rows={3}
              placeholder="Add any observations about the engine..."
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Tires Section Component
function TiresSection({ data, onAddPhoto, setData }: any) {
  const tirePositions: Array<{ key: keyof InspectionData['tires']; label: string }> = [
    { key: 'frontLeft', label: 'Front Left' },
    { key: 'frontRight', label: 'Front Right' },
    { key: 'rearLeft', label: 'Rear Left' },
    { key: 'rearRight', label: 'Rear Right' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-4"
    >
      <div className="bg-white rounded-xl shadow-md p-4">
        <h2 className="text-xl font-bold mb-4">Tire Condition</h2>
        
        <div className="grid grid-cols-2 gap-4">
          {tirePositions.map(tire => (
            <div key={tire.key} className="border border-gray-200 rounded-lg p-3">
              <h3 className="font-semibold mb-2">{tire.label}</h3>
              
              <button
                onClick={() => onAddPhoto('tire', tire.label)}
                className="w-full aspect-video rounded-lg bg-gray-100 border-2 border-dashed border-gray-300 flex flex-col items-center justify-center gap-2 mb-2 hover:bg-gray-50 transition-colors"
              >
                <Camera className="w-6 h-6 text-gray-400" />
                <span className="text-xs text-gray-600">Add Photo</span>
              </button>
              
              <div>
                <label className="block text-xs font-medium mb-1">Tread Depth (mm)</label>
                <input
                  type="number"
                  value={data.tires[tire.key].treadDepth || ''}
                  onChange={(e) => {
                    const tireKey = tire.key;
                    setData((prev: InspectionData) => ({
                      ...prev,
                      tires: {
                        ...prev.tires,
                        [tireKey]: {
                          ...prev.tires[tireKey],
                          treadDepth: parseInt(e.target.value) || 0
                        }
                      }
                    }));
                  }}
                  className="w-full px-3 py-1 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  placeholder="mm"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-4">
        <h2 className="text-xl font-bold mb-4">Brake Condition</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Front Brakes</label>
            <select
              value={data.brakes.front}
              onChange={(e) => setData((prev: InspectionData) => ({
                ...prev,
                brakes: { ...prev.brakes, front: e.target.value }
              }))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            >
              <option value="">Select condition</option>
              <option value="excellent">Excellent</option>
              <option value="good">Good</option>
              <option value="fair">Fair</option>
              <option value="poor">Poor - Needs Replacement</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Rear Brakes</label>
            <select
              value={data.brakes.rear}
              onChange={(e) => setData((prev: InspectionData) => ({
                ...prev,
                brakes: { ...prev.brakes, rear: e.target.value }
              }))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            >
              <option value="">Select condition</option>
              <option value="excellent">Excellent</option>
              <option value="good">Good</option>
              <option value="fair">Fair</option>
              <option value="poor">Poor - Needs Replacement</option>
            </select>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Test Drive Section Component
function TestDriveSection({ data, setData }: any) {
  const testDriveItems: Array<{ key: keyof InspectionData['testDrive']; label: string }> = [
    { key: 'engineSound', label: 'Engine Sound' },
    { key: 'brakes', label: 'Brakes Responsiveness' },
    { key: 'suspension', label: 'Suspension' },
    { key: 'acCooling', label: 'AC Cooling' },
    { key: 'steering', label: 'Steering & Handling' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <div className="bg-white rounded-xl shadow-md p-4">
        <h2 className="text-xl font-bold mb-4">Test Drive Checklist</h2>
        
        <div className="space-y-3">
          {testDriveItems.map(item => (
            <label
              key={item.key}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
            >
              <span className="font-medium">{item.label}</span>
              <button
                onClick={() => {
                  const itemKey = item.key;
                  setData((prev: InspectionData) => ({
                    ...prev,
                    testDrive: {
                      ...prev.testDrive,
                      [itemKey]: !prev.testDrive[itemKey]
                    }
                  }));
                }}
                className="flex-shrink-0"
              >
                {data.testDrive[item.key] ? (
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                ) : (
                  <Circle className="w-6 h-6 text-gray-300" />
                )}
              </button>
            </label>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// OBD Section Component
function OBDSection({ data, setData }: any) {
  const [connecting, setConnecting] = useState(false);

  const handleConnect = () => {
    setConnecting(true);
    setTimeout(() => {
      setConnecting(false);
      setData((prev: InspectionData) => ({
        ...prev,
        obd: {
          connected: true,
          errorCodes: ['P0171', 'P0300', 'P0420']
        }
      }));
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <div className="bg-white rounded-xl shadow-md p-4">
        <h2 className="text-xl font-bold mb-4">OBD-II Diagnostic Scan</h2>
        
        {!data.obd.connected ? (
          <div className="text-center py-8">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🔌</span>
            </div>
            <p className="text-gray-600 mb-4">Connect OBD-II device to scan for error codes</p>
            <button
              onClick={handleConnect}
              disabled={connecting}
              className="px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors disabled:opacity-50"
            >
              {connecting ? 'Connecting...' : 'Connect OBD Device'}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-green-600">
              <CheckCircle2 className="w-5 h-5" />
              <span className="font-semibold">Device Connected</span>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">Error Codes Found:</h3>
              <div className="space-y-2">
                {data.obd.errorCodes.map((code: string, index: number) => (
                  <div key={index} className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <span className="font-mono font-semibold text-red-600">{code}</span>
                    <p className="text-sm text-gray-600 mt-1">
                      {code === 'P0171' && 'System Too Lean (Bank 1)'}
                      {code === 'P0300' && 'Random/Multiple Cylinder Misfire Detected'}
                      {code === 'P0420' && 'Catalyst System Efficiency Below Threshold'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// Documents Section Component
function DocumentsSection({ data, setData }: any) {
  const documents = [
    { key: 'rc', label: 'RC (Registration Certificate)', required: true },
    { key: 'insurance', label: 'Insurance Certificate', required: true },
    { key: 'puc', label: 'PUC (Pollution Under Control)', required: true }
  ];

  const handleUpload = (docKey: string) => {
    const newPhoto: Photo = {
      id: Date.now().toString(),
      url: `https://via.placeholder.com/400x600?text=${documents.find(d => d.key === docKey)?.label}`,
      section: 'document',
      timestamp: new Date()
    };
    setData((prev: InspectionData) => ({
      ...prev,
      documents: { ...prev.documents, [docKey]: newPhoto }
    }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <div className="bg-white rounded-xl shadow-md p-4">
        <h2 className="text-xl font-bold mb-4">Vehicle Documents</h2>
        
        <div className="space-y-4">
          {documents.map(doc => (
            <div key={doc.key} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className="font-medium">{doc.label}</span>
                  {doc.required && <span className="text-red-500 ml-1">*</span>}
                </div>
                {data.documents[doc.key] && (
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                )}
              </div>
              
              {data.documents[doc.key] ? (
                <div className="mt-2">
                  <img
                    src={data.documents[doc.key].url}
                    alt={doc.label}
                    className="w-full max-w-xs rounded-lg border border-gray-200"
                  />
                  <button
                    onClick={() => setData((prev: InspectionData) => {
                      const newDocs = { ...prev.documents };
                      delete newDocs[doc.key as keyof typeof newDocs];
                      return { ...prev, documents: newDocs };
                    })}
                    className="mt-2 text-sm text-red-600 hover:text-red-800"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => handleUpload(doc.key)}
                  className="w-full mt-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors"
                >
                  <Upload className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-600">Upload {doc.label}</span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// Notes Section Component
function NotesSection({ data, isRecording, setIsRecording, setData }: any) {
  const handleVoiceNote = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTimeout(() => {
        setIsRecording(false);
        setData((prev: InspectionData) => ({
          ...prev,
          voiceNotes: [...prev.voiceNotes, `Voice note recorded at ${new Date().toLocaleTimeString()}`]
        }));
      }, 3000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-4"
    >
      <div className="bg-white rounded-xl shadow-md p-4">
        <h2 className="text-xl font-bold mb-4">Additional Notes</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Written Notes</label>
            <textarea
              value={data.notes}
              onChange={(e) => setData((prev: InspectionData) => ({
                ...prev,
                notes: e.target.value
              }))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              rows={6}
              placeholder="Add any additional observations, remarks, or concerns about the vehicle..."
            />
          </div>

          <div>
            <button
              onClick={handleVoiceNote}
              className={`w-full px-4 py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors ${
                isRecording
                  ? 'bg-red-600 text-white'
                  : 'bg-primary-100 text-primary-700 hover:bg-primary-200'
              }`}
            >
              <Mic className={`w-5 h-5 ${isRecording ? 'animate-pulse' : ''}`} />
              {isRecording ? 'Recording... (Tap to stop)' : 'Add Voice Note'}
            </button>
          </div>

          {data.voiceNotes.length > 0 && (
            <div>
              <h3 className="font-semibold mb-2">Voice Notes:</h3>
              <div className="space-y-2">
                {data.voiceNotes.map((note: string, index: number) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg flex items-start gap-2">
                    <Mic className="w-4 h-4 text-primary-600 mt-1 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{note}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

