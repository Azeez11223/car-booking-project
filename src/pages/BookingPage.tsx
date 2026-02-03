import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarDays, Clock, Car, MapPin, CreditCard, User } from 'lucide-react';
import { useParkingContext } from '../context/ParkingContext';

interface BookingProps {
  showNotification: (message: string, type: string) => void;
}

const locations = [
  { 
    id: 'marina-beach',
    name: 'Marina Beach Parking',
    address: '23, Marina Beach Road, Chennai - 600001',
    rate: 50,
    totalSpaces: 150,
    availableSpaces: 42,
    status: 'normal'
  },
  { 
    id: 't-nagar',
    name: 'T Nagar Shopping District',
    address: '45, Pondy Bazaar, T Nagar, Chennai - 600017',
    rate: 60,
    totalSpaces: 200,
    availableSpaces: 35,
    status: 'filling'
  },
  { 
    id: 'phoenix',
    name: 'Phoenix MarketCity Parking',
    address: 'Velachery Main Road, Indira Gandhi Nagar, Chennai - 600042',
    rate: 70,
    totalSpaces: 500,
    availableSpaces: 120,
    status: 'normal'
  },
  { 
    id: 'anna-nagar',
    name: 'Anna Nagar Tower Park',
    address: '2nd Avenue, Anna Nagar, Chennai - 600040',
    rate: 40,
    totalSpaces: 100,
    availableSpaces: 28,
    status: 'low'
  },
  { 
    id: 'vandalur',
    name: 'Arignar Anna Zoological Park',
    address: 'GST Road, Vandalur, Chennai - 600048',
    rate: 40,
    totalSpaces: 300,
    availableSpaces: 145,
    status: 'normal'
  },
  { 
    id: 'kilambakkam',
    name: 'Kilambakkam Bus Terminus',
    address: 'GST Road, Kilambakkam, Chennai - 600127',
    rate: 45,
    totalSpaces: 400,
    availableSpaces: 250,
    status: 'high'
  },
  { 
    id: 'airport',
    name: 'Chennai International Airport',
    address: 'GST Road, Meenambakkam, Chennai - 600027',
    rate: 80,
    totalSpaces: 1000,
    availableSpaces: 385,
    status: 'normal'
  },
  { 
    id: 'central',
    name: 'MGR Chennai Central',
    address: 'Poonamallee High Road, Park Town, Chennai - 600003',
    rate: 55,
    totalSpaces: 250,
    availableSpaces: 85,
    status: 'normal'
  }
];

const vehicleTypes = [
  { id: 'two-wheeler', name: 'Two Wheeler', factor: 0.7 },
  { id: 'sedan', name: 'Sedan', factor: 1 },
  { id: 'suv', name: 'SUV', factor: 1.2 },
  { id: 'luxury', name: 'Luxury Car', factor: 1.5 },
];

const BookingPage: React.FC<BookingProps> = ({ showNotification }) => {
  const navigate = useNavigate();
  const { setBookingData } = useParkingContext();
  
  const [location, setLocation] = useState('');
  const [vehicleType, setVehicleType] = useState('sedan');
  const [date, setDate] = useState(getTomorrowDate());
  const [startTime, setStartTime] = useState('10:00');
  const [duration, setDuration] = useState(2);
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [userName, setUserName] = useState('');
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  
  function getTomorrowDate() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  }
  
  function getMinDate() {
    return new Date().toISOString().split('T')[0];
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'filling':
        return 'bg-red-500';
      case 'low':
        return 'bg-yellow-500';
      case 'high':
        return 'bg-green-500';
      default:
        return 'bg-blue-500';
    }
  };

  const getStatusText = (status: string, available: number, total: number) => {
    const percentage = (available / total) * 100;
    if (status === 'filling') return 'Filling fast!';
    if (percentage < 30) return 'Limited spots!';
    if (percentage > 70) return 'Plenty available';
    return '';
  };
  
  const calculatePrice = () => {
    if (!location) return 0;
    
    const selectedLocation = locations.find(loc => loc.id === location);
    const selectedVehicle = vehicleTypes.find(v => v.id === vehicleType);
    
    if (!selectedLocation || !selectedVehicle) return 0;
    
    return Math.round(selectedLocation.rate * selectedVehicle.factor * duration);
  };
  
  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!location) {
      newErrors.location = 'Please select a location';
    }
    
    if (!date) {
      newErrors.date = 'Please select a date';
    }
    
    if (!startTime) {
      newErrors.startTime = 'Please select a start time';
    }
    
    if (!userName.trim()) {
      newErrors.userName = 'Please enter your name';
    }
    
    if (!vehicleNumber) {
      newErrors.vehicleNumber = 'Please enter your vehicle number';
    } else if (!/^[A-Z]{2}[0-9]{2}[A-Z]{1,2}[0-9]{4}$/.test(vehicleNumber.toUpperCase())) {
      newErrors.vehicleNumber = 'Please enter a valid vehicle number (e.g., TN01AB1234)';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    const selectedLocation = locations.find(loc => loc.id === location);
    const selectedVehicle = vehicleTypes.find(v => v.id === vehicleType);
    
    if (!selectedLocation || !selectedVehicle) {
      showNotification('Please select valid options', 'error');
      return;
    }
    
    const price = calculatePrice();
    const bookingDetails = {
      location: selectedLocation,
      vehicleType: selectedVehicle,
      date,
      startTime,
      duration,
      vehicleNumber: vehicleNumber.toUpperCase(),
      userName: userName.trim(),
      price,
      bookingId: Math.random().toString(36).substring(2, 10).toUpperCase(),
    };
    
    setBookingData(bookingDetails);
    navigate('/payment');
  };
  
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-primary-600 py-6 px-6">
              <h1 className="text-xl md:text-2xl font-bold text-white">Book Your Parking Spot</h1>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 md:p-8">
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Parking Location</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {locations.map((loc) => (
                      <div 
                        key={loc.id}
                        onClick={() => setLocation(loc.id)}
                        className={`border rounded-lg p-4 cursor-pointer transition-all ${
                          location === loc.id 
                            ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-500' 
                            : 'border-gray-200 hover:border-primary-200 hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-medium text-gray-900">{loc.name}</h3>
                          <span className="text-primary-600 font-medium">₹{loc.rate}/hr</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-500 mb-2">
                          <MapPin size={14} />
                          <span>{loc.address}</span>
                        </div>
                        <div className="mt-2">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-gray-200 rounded-full h-2">
                              <div 
                                className={`${getStatusColor(loc.status)} h-2 rounded-full`}
                                style={{ width: `${(loc.availableSpaces / loc.totalSpaces) * 100}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium">
                              {loc.availableSpaces}/{loc.totalSpaces}
                            </span>
                          </div>
                          {loc.status === 'filling' && (
                            <p className="text-sm text-red-500 mt-1">
                              {getStatusText(loc.status, loc.availableSpaces, loc.totalSpaces)}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  {errors.location && <p className="mt-2 text-sm text-red-600">{errors.location}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="user-name" className="block text-sm font-medium text-gray-700 mb-1">
                      Your Name
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        id="user-name"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        className={`block w-full pl-10 pr-3 py-2 border ${
                          errors.userName ? 'border-red-500' : 'border-gray-300'
                        } rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm`}
                        placeholder="John Doe"
                      />
                    </div>
                    {errors.userName && <p className="mt-2 text-sm text-red-600">{errors.userName}</p>}
                  </div>
                  
                  <div>
                    <label htmlFor="vehicle-type" className="block text-sm font-medium text-gray-700 mb-1">
                      Vehicle Type
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Car className="h-5 w-5 text-gray-400" />
                      </div>
                      <select
                        id="vehicle-type"
                        value={vehicleType}
                        onChange={(e) => setVehicleType(e.target.value)}
                        className="block w-full pl-10 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
                      >
                        {vehicleTypes.map((type) => (
                          <option key={type.id} value={type.id}>
                            {type.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="vehicle-number" className="block text-sm font-medium text-gray-700 mb-1">
                      Vehicle Number
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Car className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        id="vehicle-number"
                        placeholder="TN01AB1234"
                        value={vehicleNumber}
                        onChange={(e) => setVehicleNumber(e.target.value)}
                        className={`block w-full pl-10 pr-3 py-2 border ${
                          errors.vehicleNumber ? 'border-red-500' : 'border-gray-300'
                        } focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md`}
                      />
                    </div>
                    {errors.vehicleNumber && <p className="mt-2 text-sm text-red-600">{errors.vehicleNumber}</p>}
                  </div>
                  
                  <div>
                    <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
                      Date
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <CalendarDays className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="date"
                        id="date"
                        min={getMinDate()}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className={`block w-full pl-10 pr-3 py-2 border ${
                          errors.date ? 'border-red-500' : 'border-gray-300'
                        } focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md`}
                      />
                    </div>
                    {errors.date && <p className="mt-2 text-sm text-red-600">{errors.date}</p>}
                  </div>
                  
                  <div>
                    <label htmlFor="start-time" className="block text-sm font-medium text-gray-700 mb-1">
                      Start Time
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Clock className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="time"
                        id="start-time"
                        value={startTime}
                        onChange={(e) => setStartTime(e.target.value)}
                        className={`block w-full pl-10 pr-3 py-2 border ${
                          errors.startTime ? 'border-red-500' : 'border-gray-300'
                        } focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md`}
                      />
                    </div>
                    {errors.startTime && <p className="mt-2 text-sm text-red-600">{errors.startTime}</p>}
                  </div>
                  
                  <div>
                    <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-1">
                      Duration (hours)
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Clock className="h-5 w-5 text-gray-400" />
                      </div>
                      <select
                        id="duration"
                        value={duration}
                        onChange={(e) => setDuration(Number(e.target.value))}
                        className="block w-full pl-10 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
                      >
                        {[1, 2, 3, 4, 5, 6, 8, 10, 12, 24].map((hours) => (
                          <option key={hours} value={hours}>
                            {hours} {hours === 1 ? 'hour' : 'hours'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex flex-col md:flex-row justify-between items-center">
                  <div className="mb-4 md:mb-0">
                    <p className="text-sm text-gray-500">Total Amount</p>
                    <p className="text-2xl font-bold text-gray-900">₹{calculatePrice()}</p>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full md:w-auto px-6 py-3 bg-primary-600 text-white font-medium rounded-md shadow-sm hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 flex items-center justify-center gap-2"
                  >
                    <CreditCard size={20} />
                    Proceed to Payment
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;