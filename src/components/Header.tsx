import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Car, Menu, X, UserCircle, Phone, Mail } from 'lucide-react';

interface HeaderProps {
  isLoggedIn: boolean;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ isLoggedIn, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<{ name?: string; email: string } | null>(null);

  useEffect(() => {
    const userData = localStorage.getItem('parkease-user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, [isLoggedIn]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-3">
          <Link to="/" className="flex items-center gap-2 text-primary-600 font-bold text-xl transition-transform hover:scale-105">
            <Car size={28} className="text-primary-700" />
            <span>QUICKPARK</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <div className="text-right mr-4">
              <p className="text-sm text-gray-600">Contact Us:</p>
              <div className="flex items-center gap-4">
                <a href="tel:+919876543210" className="flex items-center text-gray-600 hover:text-primary-600">
                  <Phone size={16} className="mr-1" />
                  <span>+91 9876543210</span>
                </a>
                <a href="mailto:support@quickpark.com" className="flex items-center text-gray-600 hover:text-primary-600">
                  <Mail size={16} className="mr-1" />
                  <span>support@quickpark.com</span>
                </a>
              </div>
            </div>

            {isLoggedIn && user && (
              <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-lg">
                <UserCircle size={20} className="text-primary-600" />
                <span className="text-gray-700">{user.name || user.email}</span>
              </div>
            )}

            {/* Desktop Navigation */}
            <nav className="flex items-center gap-6">
              <Link to="/" className="text-gray-700 hover:text-primary-600 transition-colors">Home</Link>
              {isLoggedIn ? (
                <>
                  <Link to="/dashboard" className="text-gray-700 hover:text-primary-600 transition-colors">Dashboard</Link>
                  <Link to="/booking" className="text-gray-700 hover:text-primary-600 transition-colors">Book Parking</Link>
                  <button 
                    onClick={onLogout} 
                    className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-md hover:bg-red-100 transition-colors"
                  >
                    <UserCircle size={20} />
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex items-center gap-4">
                  <Link 
                    to="/login" 
                    className="flex items-center gap-2 text-gray-700 hover:text-primary-600 transition-colors"
                  >
                    <UserCircle size={20} />
                    Login
                  </Link>
                  <Link 
                    to="/register" 
                    className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition-colors"
                  >
                    Register
                  </Link>
                </div>
              )}
            </nav>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-gray-700" onClick={toggleMenu}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white py-4 px-4 shadow-lg absolute w-full animate-fade-in-down">
          <nav className="flex flex-col gap-4">
            <Link 
              to="/" 
              className="text-gray-700 hover:text-primary-600 transition-colors py-2 border-b border-gray-100"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            {isLoggedIn ? (
              <>
                <div className="flex items-center gap-2 py-2 border-b border-gray-100">
                  <UserCircle size={20} className="text-primary-600" />
                  <span className="text-gray-700">{user?.name || user?.email}</span>
                </div>
                <Link 
                  to="/dashboard" 
                  className="text-gray-700 hover:text-primary-600 transition-colors py-2 border-b border-gray-100"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <Link 
                  to="/booking" 
                  className="text-gray-700 hover:text-primary-600 transition-colors py-2 border-b border-gray-100"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Book Parking
                </Link>
                <button 
                  onClick={() => {
                    onLogout();
                    setIsMenuOpen(false);
                  }} 
                  className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-md hover:bg-red-100 transition-colors mt-2"
                >
                  <UserCircle size={20} />
                  Logout
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-4 mt-2">
                <Link 
                  to="/login" 
                  className="flex items-center gap-2 text-gray-700 hover:text-primary-600 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <UserCircle size={20} />
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition-colors text-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Register
                </Link>
              </div>
            )}

            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-600 mb-2">Contact Us:</p>
              <a href="tel:+919876543210" className="flex items-center text-gray-600 hover:text-primary-600 mb-2">
                <Phone size={16} className="mr-2" />
                <span>+91 9876543210</span>
              </a>
              <a href="mailto:support@quickpark.com" className="flex items-center text-gray-600 hover:text-primary-600">
                <Mail size={16} className="mr-2" />
                <span>support@quickpark.com</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;