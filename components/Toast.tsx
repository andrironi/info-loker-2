import React from 'react';
import { useToast } from '../context/ToastContext';

const Toast: React.FC = () => {
  const { message } = useToast();

  return (
    <div 
      className={`fixed bottom-5 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white px-4 py-2.5 rounded-full shadow-lg transition-all duration-300 z-[60] flex items-center gap-3 ${
        message ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'
      }`}
    >
      <i className="fa-solid fa-circle-check text-green-400"></i>
      <span className="text-xs font-medium">{message}</span>
    </div>
  );
};

export default Toast;