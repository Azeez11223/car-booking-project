import React from 'react';
import { CheckCircle, AlertCircle, Info } from 'lucide-react';

interface NotificationPopupProps {
  message: string;
  type: string;
}

const NotificationPopup: React.FC<NotificationPopupProps> = ({ message, type }) => {
  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-400" />;
      case 'error':
        return <AlertCircle className="h-5 w-5 text-red-400" />;
      default:
        return <Info className="h-5 w-5 text-blue-400" />;
    }
  };

  const getBackgroundColor = () => {
    switch (type) {
      case 'success':
        return 'bg-green-50 border-green-100';
      case 'error':
        return 'bg-red-50 border-red-100';
      default:
        return 'bg-blue-50 border-blue-100';
    }
  };

  const getTextColor = () => {
    switch (type) {
      case 'success':
        return 'text-green-800';
      case 'error':
        return 'text-red-800';
      default:
        return 'text-blue-800';
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-fade-in">
      <div className={`flex items-center p-4 rounded-lg shadow-lg border ${getBackgroundColor()}`}>
        <div className="flex-shrink-0">{getIcon()}</div>
        <div className={`ml-3 ${getTextColor()}`}>{message}</div>
      </div>
    </div>
  );
};

export default NotificationPopup;