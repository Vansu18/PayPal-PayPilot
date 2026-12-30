import React from 'react';
import { CheckCircle2, AlertTriangle, Info } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const NotificationToast: React.FC = () => {
  const { notification } = useApp();

  if (!notification) return null;

  const icons = {
    success: <CheckCircle2 className="w-4 h-4 text-[#0D7856] shrink-0" />,
    warning: <AlertTriangle className="w-4 h-4 text-[#B45309] shrink-0" />,
    info: <Info className="w-4 h-4 text-[#003087] shrink-0" />,
  };

  const borders = {
    success: 'border-[#0D7856]/20 bg-white',
    warning: 'border-[#B45309]/30 bg-white',
    info: 'border-[#003087]/20 bg-white',
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 transition-all duration-300 animate-in slide-in-from-bottom-2">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-2xl border shadow-dropdown text-xs text-[#092C65] ${borders[notification.type]}`}>
        {icons[notification.type]}
        <span className="font-semibold tracking-tight">{notification.message}</span>
      </div>
    </div>
  );
};
