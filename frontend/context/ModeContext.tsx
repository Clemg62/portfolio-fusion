import React, { createContext, useContext, useState } from 'react';

export type Mode = 'it' | 'creative';

interface ModeContextType {
  mode: Mode;
  setMode: (mode: Mode) => void;
  isIT: boolean;
  isCreative: boolean;
}

const ModeContext = createContext<ModeContextType>({
  mode: 'it',
  setMode: () => {},
  isIT: true,
  isCreative: false,
});

export const ModeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<Mode>('it');

  return (
    <ModeContext.Provider
      value={{
        mode,
        setMode,
        isIT: mode === 'it',
        isCreative: mode === 'creative',
      }}
    >
      {children}
    </ModeContext.Provider>
  );
};

export const useMode = () => useContext(ModeContext);
