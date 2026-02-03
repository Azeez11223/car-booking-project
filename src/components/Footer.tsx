import React from 'react';
import { Car, Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Car size={24} className="text-primary-400" />
              <h3 className="text-xl font-bold">QUICK PARK</h3>
            </div>
            <p className="text-gray-300 mb-4">
              Making parking easy and convenient at the best locations across the city.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-primary-400 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="text-gray-300 hover:text-primary-400 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-twitter"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              <a href="#" className="text-gray-300 hover:text-primary-400 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Parking Locations</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-primary-400" />
                <span>Anna Nagar</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-primary-400" />
                <span>Egmore</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-primary-400" />
                <span>Central</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-primary-400" />
                <span>Guindy</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-primary-400" />
                <span>T.Nagar</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-primary-400" />
                <span>Airport</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-primary-400" />
                <span>Mall</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <p className="flex items-center gap-2">
                <Phone size={16} className="text-primary-400" />
                <span>+91 9876543210</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail size={16} className="text-primary-400" />
                <span>support@quickpark.com</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin size={16} className="text-primary-400" />
                <span>123 vandalur, Chennai, India</span>
              </p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Quickpark. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;