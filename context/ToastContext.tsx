import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { ToastContextType } from '../types';

// Extended interface to include message state
interface ToastContextState extends ToastContextType {
  message: string | null;
}

// Create context with the extended state
const ToastContext = createContext<ToastContextState | undefined>(undefined);

export const ToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [message, setMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setMessage(msg);
    setTimeout(() => {
      setMessage(null);
    }, 3000);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, message }}>
      {children}
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};