import React, { createContext, useContext, useState } from 'react';

type ReaderWidth = 'mobile' | 'standard' | 'wide';

interface ReaderContextType {
  lightsOff: boolean;
  toggleLightsOff: () => void;
  setLightsOff: (val: boolean) => void;
  readerWidth: ReaderWidth;
  setReaderWidth: (width: ReaderWidth) => void;
  server: string;
  setServer: (server: string) => void;
  showCommentsDrawer: boolean;
  setShowCommentsDrawer: (val: boolean) => void;
}

const ReaderContext = createContext<ReaderContextType | undefined>(undefined);

export const ReaderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lightsOff, setLightsOff] = useState<boolean>(false);
  const [readerWidth, setReaderWidth] = useState<ReaderWidth>('standard');
  const [server, setServer] = useState<string>('VIP Cloud (Auto)');
  const [showCommentsDrawer, setShowCommentsDrawer] = useState<boolean>(false);

  const toggleLightsOff = () => {
    setLightsOff(prev => !prev);
  };

  return (
    <ReaderContext.Provider
      value={{
        lightsOff,
        toggleLightsOff,
        setLightsOff,
        readerWidth,
        setReaderWidth,
        server,
        setServer,
        showCommentsDrawer,
        setShowCommentsDrawer
      }}
    >
      {children}
    </ReaderContext.Provider>
  );
};

export const useReader = () => {
  const context = useContext(ReaderContext);
  if (!context) {
    throw new Error('useReader must be used within a ReaderProvider');
  }
  return context;
};
