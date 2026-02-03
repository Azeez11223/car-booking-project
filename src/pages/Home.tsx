import React from 'react';
import { Link } from 'react-router-dom';
import { Car, Clock, CreditCard, MapPin, Shield, ThumbsUp } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16 md:py-24">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
              Easy Parking Solutions for Your Convenience
            </h1>
            <p className="text-lg md:text-xl mb-8 text-blue-100">
              Book parking spots in advance at prime locations across the city. Save time and avoid the hassle of finding parking spaces.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/booking" 
                className="bg-white text-blue-800 px-6 py-3 rounded-md font-semibold hover:bg-blue-50 transition-colors shadow-md"
              >
                Book Now
              </Link>
              <Link 
                to="/login" 
                className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-md font-semibold hover:bg-white/10 transition-colors"
              >
                Sign In
              </Link>
            </div>
          </div>
          <div className="md:w-1/2">
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <h2 className="text-2xl font-semibold mb-4">Available Locations</h2>
              <div className="grid grid-cols-2 gap-4">
                {['Anna Nagar', 'Egmore', 'Central', 'Guindy', 'T.Nagar', 'Airport', 'Mall'].map((location) => (
                  <div key={location} className="flex items-center gap-2 text-white">
                    <MapPin size={16} />
                    <span>{location}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-50 to-transparent"></div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6 bg-blue-50 rounded-lg">
              <div className="bg-primary-600 p-3 rounded-full mb-4">
                <Clock className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Easy Booking</h3>
              <p className="text-gray-600">Book your parking spot in advance with just a few clicks. Save time and ensure a spot is waiting for you.</p>
            </div>
            
            <div className="flex flex-col items-center text-center p-6 bg-blue-50 rounded-lg">
              <div className="bg-primary-600 p-3 rounded-full mb-4">
                <MapPin className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Prime Locations</h3>
              <p className="text-gray-600">Multiple parking locations across the city at key areas for your convenience.</p>
            </div>
            
            <div className="flex flex-col items-center text-center p-6 bg-blue-50 rounded-lg">
              <div className="bg-primary-600 p-3 rounded-full mb-4">
                <Shield className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Secure Parking</h3>
              <p className="text-gray-600">All our parking locations are monitored 24/7 to ensure the safety of your vehicle.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-800 to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Book Your Parking Spot?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">Experience the convenience of booking your parking spot in advance. No more driving around looking for spaces.</p>
          <Link 
            to="/booking" 
            className="bg-white text-blue-800 px-8 py-3 rounded-md font-semibold hover:bg-blue-50 transition-colors shadow-lg inline-block"
          >
            Book Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;