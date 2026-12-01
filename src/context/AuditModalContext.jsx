import React, { createContext, useContext, useState, useCallback } from 'react';

const AuditModalContext = createContext({
  isOpen: false,
  preselectedTier: null,
  preselectedServices: [],
  openAuditModal: () => {},
  closeAuditModal: () => {},
});

export const AuditModalProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [preselectedTier, setPreselectedTier] = useState(null);
  const [preselectedServices, setPreselectedServices] = useState([]);

  const openAuditModal = useCallback((options = {}) => {
    setPreselectedTier(options.tierName || null);
    setPreselectedServices(options.serviceIds || []);
    setIsOpen(true);
  }, []);

  const closeAuditModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <AuditModalContext.Provider
      value={{
        isOpen,
        preselectedTier,
        preselectedServices,
        openAuditModal,
        closeAuditModal,
      }}
    >
      {children}
    </AuditModalContext.Provider>
  );
};

export const useAuditModal = () => useContext(AuditModalContext);
