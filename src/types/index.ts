export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  vehicleDetails?: {
    vehicleNumber?: string;
    vehicleType?: 'Bike' | 'Car' | 'SUV' | 'EV';
  };
  role?: 'user' | 'admin';
}

export interface ParkingSlot {
  _id: string;
  slotId: string;
  mall: string;
  city: string;
  basement: 'B1' | 'B2';
  vehicleType: 'Bike' | 'Car' | 'SUV' | 'EV';
  status: 'available' | 'occupied' | 'reserved' | 'maintenance';
}

export interface Booking {
  _id: string;
  userId: string;
  slotId: string;
  mall: string;
  city: string;
  basement: 'B1' | 'B2';
  vehicleType: 'Bike' | 'Car' | 'SUV' | 'EV';
  vehicleNumber: string;
  entryTime?: Date;
  exitTime?: Date;
  bookingTime: Date;
  paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded';
  amount: number;
  qrCode?: string;
  status: 'reserved' | 'active' | 'completed' | 'cancelled';
}

export interface SlotAvailability {
  mall: string;
  vehicleType: 'Bike' | 'Car' | 'SUV' | 'EV';
  counts: {
    B1: number;
    B2: number;
    total: number;
  };
  slots: {
    B1: ParkingSlot[];
    B2: ParkingSlot[];
  };
}
