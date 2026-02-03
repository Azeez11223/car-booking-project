import React, { createContext, useContext, useState } from 'react';

interface BookingDetails {
  location: {
    id: string;
    name: string;
    rate: number;
    spaces: number;
  };
  vehicleType: {
    id: string;
    name: string;
    factor: number;
  };
  date: string;
  startTime: string;
  duration: number;
  vehicleNumber: string;
  userName: string;
  price: number;
  bookingId: string;
}

interface ParkingContextType {
  bookingData: BookingDetails | null;
  setBookingData: (data: BookingDetails | null) => void;
}

const ParkingContext = createContext<ParkingContextType | undefined>(undefined);

export const ParkingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bookingData, setBookingData] = useState<BookingDetails | null>(null);

  return (
    <ParkingContext.Provider value={{ bookingData, setBookingData }}>
      {children}
    </ParkingContext.Provider>
  );
};

export const useParkingContext = () => {
  const context = useContext(ParkingContext);
  if (context === undefined) {
    throw new Error('useParkingContext must be used within a ParkingProvider');
  }
  return context;
};