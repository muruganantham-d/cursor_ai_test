import { Booking, InspectionData } from '../types';

export const dummyBookings: Booking[] = [
  {
    id: '1',
    customerName: 'Rahul Sharma',
    phone: '+91 98765 43210',
    vehicleModel: 'Honda City 2020',
    vehicleYear: 2020,
    registrationNumber: 'MH-12-AB-1234',
    appointmentTime: '10:00 AM',
    location: 'Andheri West, Mumbai',
    status: 'pending'
  },
  {
    id: '2',
    customerName: 'Priya Patel',
    phone: '+91 98765 43211',
    vehicleModel: 'Maruti Swift 2019',
    vehicleYear: 2019,
    registrationNumber: 'DL-01-CD-5678',
    appointmentTime: '11:30 AM',
    location: 'Connaught Place, Delhi',
    status: 'pending'
  },
  {
    id: '3',
    customerName: 'Amit Kumar',
    phone: '+91 98765 43212',
    vehicleModel: 'Hyundai Creta 2021',
    vehicleYear: 2021,
    registrationNumber: 'KA-03-EF-9012',
    appointmentTime: '2:00 PM',
    location: 'Koramangala, Bangalore',
    status: 'pending'
  },
  {
    id: '4',
    customerName: 'Sneha Reddy',
    phone: '+91 98765 43213',
    vehicleModel: 'Toyota Innova 2018',
    vehicleYear: 2018,
    registrationNumber: 'TS-09-GH-3456',
    appointmentTime: '4:00 PM',
    location: 'Hitech City, Hyderabad',
    status: 'pending'
  }
];

export const initialInspectionData: InspectionData = {
  bookingId: '',
  exterior: {
    photos: [],
    damages: []
  },
  interior: {
    photos: [],
    seats: '',
    dashboard: '',
    ac: '',
    infotainment: '',
    odometer: 0
  },
  engine: {
    photos: [],
    oilCondition: '',
    leakage: false,
    notes: ''
  },
  tires: {
    frontLeft: { treadDepth: 0 },
    frontRight: { treadDepth: 0 },
    rearLeft: { treadDepth: 0 },
    rearRight: { treadDepth: 0 }
  },
  brakes: {
    front: '',
    rear: ''
  },
  testDrive: {
    engineSound: false,
    brakes: false,
    suspension: false,
    acCooling: false,
    steering: false
  },
  obd: {
    connected: false,
    errorCodes: []
  },
  documents: {},
  notes: '',
  voiceNotes: [],
  progress: 0,
  submitted: false
};

// Exterior photo grid positions (36 positions as per Dubizzle style)
export const exteriorPhotoPositions = [
  'Front View', 'Front Left', 'Front Right',
  'Left Side Full', 'Left Front Door', 'Left Rear Door',
  'Rear View', 'Rear Left', 'Rear Right',
  'Right Side Full', 'Right Front Door', 'Right Rear Door',
  'Front Bumper', 'Rear Bumper', 'Front Hood',
  'Roof', 'Windshield Front', 'Windshield Rear',
  'Left Headlight', 'Right Headlight', 'Left Taillight', 'Right Taillight',
  'Front Wheel Left', 'Front Wheel Right', 'Rear Wheel Left', 'Rear Wheel Right',
  'Driver Door', 'Passenger Door', 'Rear Left Door', 'Rear Right Door',
  'Trunk/Boot', 'Front Grill', 'Side Mirror Left', 'Side Mirror Right',
  'Dashboard Overview', 'Center Console'
];

export const damageTypes = [
  { id: 'scratch', label: 'Scratch', color: 'bg-yellow-100 text-yellow-800' },
  { id: 'dent', label: 'Dent', color: 'bg-orange-100 text-orange-800' },
  { id: 'crack', label: 'Crack', color: 'bg-red-100 text-red-800' },
  { id: 'paint-chip', label: 'Paint Chip', color: 'bg-blue-100 text-blue-800' },
  { id: 'missing-part', label: 'Missing Part', color: 'bg-gray-100 text-gray-800' }
];

