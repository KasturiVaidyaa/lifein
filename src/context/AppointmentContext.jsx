import { createContext, useContext, useState } from 'react';

const AppointmentContext = createContext(null);

export function AppointmentProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultDepartment, setDefaultDepartment] = useState('');

  const openAppointmentModal = (department = '') => {
    setDefaultDepartment(department);
    setIsOpen(true);
  };

  const closeAppointmentModal = () => {
    setIsOpen(false);
  };

  return (
    <AppointmentContext.Provider
      value={{ isOpen, defaultDepartment, openAppointmentModal, closeAppointmentModal }}
    >
      {children}
    </AppointmentContext.Provider>
  );
}

export function useAppointment() {
  const ctx = useContext(AppointmentContext);
  if (!ctx) {
    throw new Error('useAppointment must be used within an AppointmentProvider');
  }
  return ctx;
}
