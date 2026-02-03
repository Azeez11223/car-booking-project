import React from 'react';
import { useParkingContext } from '../context/ParkingContext';

interface DashboardProps {
  showNotification: (message: string, type?: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ showNotification }) => {
  const { parkingSpots } = useParkingContext();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Active Bookings Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Active Bookings</h2>
          <div className="space-y-4">
            {/* We'll implement active bookings display here */}
            <p className="text-gray-600">No active bookings found.</p>
          </div>
        </div>

        {/* Available Spots Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Available Spots</h2>
          <div className="space-y-4">
            <p className="text-gray-600">
              {parkingSpots?.length || 0} spots available
            </p>
          </div>
        </div>

        {/* Quick Actions Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
          <div className="space-y-4">
            <button
              onClick={() => showNotification('Redirecting to booking page...', 'info')}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
            >
              Book a Spot
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;