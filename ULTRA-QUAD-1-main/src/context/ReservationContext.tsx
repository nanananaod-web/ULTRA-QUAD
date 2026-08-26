import React, { createContext, useContext, useState, useCallback } from 'react';

export interface ReservationSeed {
  experienceName: string;
  offerTitle?: string | null;
  price?: string | null;
}

interface ReservationContextValue {
  isOpen: boolean;
  seed: ReservationSeed | null;
  openReservation: (seed: ReservationSeed) => void;
  closeReservation: () => void;
}

const ReservationContext = createContext<ReservationContextValue | null>(null);

export function ReservationProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [seed, setSeed] = useState<ReservationSeed | null>(null);

  const openReservation = useCallback((next: ReservationSeed) => {
    setSeed(next);
    setIsOpen(true);
  }, []);

  const closeReservation = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <ReservationContext.Provider
      value={{ isOpen, seed, openReservation, closeReservation }}
    >
      {children}
    </ReservationContext.Provider>
  );
}

export function useReservation() {
  const ctx = useContext(ReservationContext);
  if (!ctx) throw new Error('useReservation must be used within ReservationProvider');
  return ctx;
}
