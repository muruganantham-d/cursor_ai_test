export interface Booking {
  id: string;
  customerName: string;
  phone: string;
  vehicleModel: string;
  vehicleYear: number;
  registrationNumber: string;
  appointmentTime: string;
  location: string;
  status: 'pending' | 'in-progress' | 'completed';
}

export interface Photo {
  id: string;
  url: string;
  section: string;
  timestamp: Date;
}

export interface Damage {
  id: string;
  type: 'scratch' | 'dent' | 'crack' | 'paint-chip' | 'missing-part';
  location: string;
  severity: 'minor' | 'moderate' | 'major';
  notes?: string;
}

export interface InspectionData {
  bookingId: string;
  exterior: {
    photos: Photo[];
    damages: Damage[];
  };
  interior: {
    photos: Photo[];
    seats: string;
    dashboard: string;
    ac: string;
    infotainment: string;
    odometer: number;
  };
  engine: {
    photos: Photo[];
    oilCondition: string;
    leakage: boolean;
    notes: string;
  };
  tires: {
    frontLeft: { photo?: Photo; treadDepth: number };
    frontRight: { photo?: Photo; treadDepth: number };
    rearLeft: { photo?: Photo; treadDepth: number };
    rearRight: { photo?: Photo; treadDepth: number };
  };
  brakes: {
    front: string;
    rear: string;
  };
  testDrive: {
    engineSound: boolean;
    brakes: boolean;
    suspension: boolean;
    acCooling: boolean;
    steering: boolean;
  };
  obd: {
    connected: boolean;
    errorCodes: string[];
  };
  documents: {
    rc?: Photo;
    insurance?: Photo;
    puc?: Photo;
  };
  notes: string;
  voiceNotes: string[];
  progress: number;
  submitted: boolean;
}

