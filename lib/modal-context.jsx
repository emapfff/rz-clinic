'use client';
import { createContext, useContext, useState } from 'react';

const ModalCtx = createContext(null);

export function ModalProvider({ children }) {
  const [askOpen,  setAskOpen]  = useState(false);
  const [bookOpen, setBookOpen] = useState(false);

  return (
    <ModalCtx.Provider value={{
      askOpen, bookOpen,
      openAsk:  () => setAskOpen(true),
      closeAsk: () => setAskOpen(false),
      openBook: () => setBookOpen(true),
      closeBook:() => setBookOpen(false),
    }}>
      {children}
    </ModalCtx.Provider>
  );
}

export function useModal() {
  const ctx = useContext(ModalCtx);
  if (!ctx) throw new Error('useModal must be inside ModalProvider');
  return ctx;
}
