import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ParkingProvider } from './context/ParkingContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import BookingPage from './pages/BookingPage';
import PaymentPage from './pages/PaymentPage';
import NotificationPopup from './components/NotificationPopup';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });

  useEffect(() => {
    // Check if user is logged in
    const user = localStorage.getItem('parkease-user');
    if (user) {
      setIsLoggedIn(true);
    }
  }, []);

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: '' });
    }, 3000);
  };

  const logout = () => {
    localStorage.removeItem('parkease-user');
    setIsLoggedIn(false);
    showNotification('You have been logged out successfully', 'info');
  };

  return (
    <Router>
      <ParkingProvider>
        <div className="flex flex-col min-h-screen bg-gray-50">
          <Header isLoggedIn={isLoggedIn} onLogout={logout} />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route 
                path="/login" 
                element={isLoggedIn ? <Navigate to="/dashboard" /> : <Login setIsLoggedIn={setIsLoggedIn} showNotification={showNotification} />} 
              />
              <Route 
                path="/register" 
                element={isLoggedIn ? <Navigate to="/dashboard" /> : <Register setIsLoggedIn={setIsLoggedIn} showNotification={showNotification} />} 
              />
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute isLoggedIn={isLoggedIn}>
                    <Dashboard showNotification={showNotification} />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/booking" 
                element={
                  <ProtectedRoute isLoggedIn={isLoggedIn}>
                    <BookingPage showNotification={showNotification} />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/payment" 
                element={
                  <ProtectedRoute isLoggedIn={isLoggedIn}>
                    <PaymentPage showNotification={showNotification} />
                  </ProtectedRoute>
                } 
              />
            </Routes>
          </main>
          <Footer />
          {notification.show && (
            <NotificationPopup message={notification.message} type={notification.type} />
          )}
        </div>
      </ParkingProvider>
    </Router>
  );
}

export default App;