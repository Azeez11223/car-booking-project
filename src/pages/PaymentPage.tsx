import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Calendar, Lock, IndianRupee } from 'lucide-react';
import { useParkingContext } from '../context/ParkingContext';
import QRCode from 'qrcode.react';

interface PaymentPageProps {
  showNotification: (message: string, type: string) => void;
}

const PaymentPage: React.FC<PaymentPageProps> = ({ showNotification }) => {
  const navigate = useNavigate();
  const { bookingData, setBookingData } = useParkingContext();
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [parkingSlot] = useState(`${bookingData?.location.name.substring(0, 2).toUpperCase()}${Math.floor(Math.random() * 100) + 1}`);
  
  if (!bookingData) {
    navigate('/booking');
    return null;
  }

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirmation(true);
  };

  const getQRData = () => {
    return `upi://pay?pa=mohammedazeez797@okhdfcbank&pn=QuickPark&am=${bookingData.price}&cu=INR&tn=${bookingData.bookingId}`;
  };

  if (showConfirmation) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="bg-green-600 py-6 px-6 text-center">
                <h1 className="text-2xl font-bold text-white">Booking Confirmed!</h1>
              </div>
              
              <div className="p-6 md:p-8">
                <div className="flex flex-col items-center mb-8">
                  <div className="bg-gray-100 p-4 rounded-lg mb-4">
                    <QRCode value={getQRData()} size={200} />
                  </div>
                  <p className="text-sm text-gray-500 mb-4">Scan QR code to view booking details</p>
                  <div className="text-center mb-4">
                    <h2 className="text-2xl font-bold text-primary-600">Parking Slot: {parkingSlot}</h2>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-lg font-semibold mb-4">Booking Details</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Booking ID</p>
                      <p className="font-medium">{bookingData.bookingId}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Location</p>
                      <p className="font-medium">{bookingData.location.name}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Vehicle Type</p>
                      <p className="font-medium">{bookingData.vehicleType.name}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Vehicle Number</p>
                      <p className="font-medium">{bookingData.vehicleNumber}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Date & Time</p>
                      <p className="font-medium">{bookingData.date} at {bookingData.startTime}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Duration</p>
                      <p className="font-medium">{bookingData.duration} hours</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Amount Paid</p>
                      <p className="font-medium">₹{bookingData.price}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex justify-center">
                  <button
                    onClick={() => {
                      setBookingData(null);
                      navigate('/dashboard');
                    }}
                    className="bg-primary-600 text-white px-6 py-2 rounded-md hover:bg-primary-700 transition-colors"
                  >
                    Go to Dashboard
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-primary-600 py-6 px-6">
              <h1 className="text-xl md:text-2xl font-bold text-white">Complete Payment</h1>
            </div>
            
            <div className="p-6 md:p-8">
              <div className="mb-8 p-4 bg-gray-50 rounded-lg">
                <h2 className="text-lg font-semibold mb-4">Booking Summary</h2>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Location</p>
                    <p className="font-medium">{bookingData.location.name}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Vehicle Type</p>
                    <p className="font-medium">{bookingData.vehicleType.name}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Date & Time</p>
                    <p className="font-medium">{bookingData.date} at {bookingData.startTime}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Duration</p>
                    <p className="font-medium">{bookingData.duration} hours</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Vehicle Number</p>
                    <p className="font-medium">{bookingData.vehicleNumber}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Booking ID</p>
                    <p className="font-medium">{bookingData.bookingId}</p>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-4">Select Payment Method</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-4 border rounded-lg flex items-center gap-3 ${
                      paymentMethod === 'upi' 
                        ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-500' 
                        : 'border-gray-200'
                    }`}
                  >
                    <IndianRupee className={paymentMethod === 'upi' ? 'text-primary-600' : 'text-gray-400'} />
                    <div className="text-left">
                      <p className="font-medium">UPI Payment</p>
                      <p className="text-sm text-gray-500">Pay using any UPI app</p>
                    </div>
                  </button>
                  
                  <button
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 border rounded-lg flex items-center gap-3 ${
                      paymentMethod === 'card' 
                        ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-500' 
                        : 'border-gray-200'
                    }`}
                  >
                    <CreditCard className={paymentMethod === 'card' ? 'text-primary-600' : 'text-gray-400'} />
                    <div className="text-left">
                      <p className="font-medium">Card Payment</p>
                      <p className="text-sm text-gray-500">Credit or Debit card</p>
                    </div>
                  </button>
                </div>
              </div>

              {paymentMethod === 'upi' && (
                <div className="mb-8">
                  <div className="flex flex-col items-center">
                    <div className="bg-gray-100 p-4 rounded-lg mb-4">
                      <QRCode value={getQRData()} size={200} />
                    </div>
                    <p className="text-sm font-medium text-gray-700 mb-2">UPI ID: mohammedazeez797@okhdfcbank</p>
                    <p className="text-sm text-gray-500">Scan QR code with any UPI app to pay</p>
                  </div>
                </div>
              )}

              {paymentMethod === 'card' && (
                <div className="mb-8">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Card Number
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <CreditCard className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Expiry Date
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Calendar className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            type="text"
                            placeholder="MM/YY"
                            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          CVV
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Lock className="h-5 w-5 text-gray-400" />
                          </div>
                          
                          <input
                            type="password"
                            placeholder="123"
                            maxLength={3}
                            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex flex-col md:flex-row justify-between items-center">
                  <div className="mb-4 md:mb-0">
                    <p className="text-sm text-gray-500">Total Amount</p>
                    <p className="text-2xl font-bold text-gray-900">₹{bookingData.price}</p>
                  </div>
                  
                  <button
                    onClick={handlePayment}
                    className="w-full md:w-auto px-6 py-3 bg-primary-600 text-white font-medium rounded-md shadow-sm hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 flex items-center justify-center gap-2"
                  >
                    <CreditCard size={20} />
                    Complete Payment
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;