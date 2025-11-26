import React, { useEffect } from 'react';
import { X, Bell, CheckCircle, AlertTriangle } from 'lucide-react';
import { Notification } from '../types';

interface NotificationSystemProps {
  notifications: Notification[];
  onDismiss: (id: string) => void;
}

const Toast: React.FC<{ notification: Notification; onDismiss: (id: string) => void }> = ({ notification, onDismiss }) => {
  // Auto-dismiss logic
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(notification.id);
    }, 6000);
    return () => clearTimeout(timer);
  }, [notification.id, onDismiss]);

  const getIcon = () => {
    switch (notification.type) {
      case 'success': return <CheckCircle className="text-green-500" size={20} />;
      case 'warning': return <AlertTriangle className="text-amber-500" size={20} />;
      case 'error': return <AlertTriangle className="text-red-500" size={20} />;
      default: return <Bell className="text-indigo-600" size={20} />;
    }
  };

  const getBorderColor = () => {
    switch (notification.type) {
      case 'success': return 'border-green-500';
      case 'warning': return 'border-amber-500';
      case 'error': return 'border-red-500';
      default: return 'border-indigo-600';
    }
  };

  return (
    <div 
      className={`bg-white w-80 md:w-96 rounded-lg shadow-2xl border-l-4 ${getBorderColor()} p-4 flex items-start gap-3 relative transform transition-all duration-300 hover:scale-[1.02] animate-in slide-in-from-right-full fade-in`}
      role="alert"
    >
       <div className="flex-shrink-0 mt-0.5">{getIcon()}</div>
       <div className="flex-1 pr-6">
         <h4 className="font-bold text-gray-900 text-sm leading-tight">{notification.title}</h4>
         <p className="text-gray-600 text-sm mt-1 leading-relaxed">{notification.message}</p>
         <p className="text-xs text-gray-400 mt-2 text-right">{new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
       </div>
       <button 
        onClick={() => onDismiss(notification.id)} 
        className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-colors"
        aria-label="Close notification"
       >
         <X size={16} />
       </button>
    </div>
  );
};

export const NotificationSystem: React.FC<NotificationSystemProps> = ({ notifications, onDismiss }) => {
  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-3 pointer-events-none">
      {notifications.map((n) => (
        <div key={n.id} className="pointer-events-auto">
          <Toast notification={n} onDismiss={onDismiss} />
        </div>
      ))}
    </div>
  );
};