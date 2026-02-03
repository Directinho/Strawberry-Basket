import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type SettingsContextValue = {
  showIcons: boolean;
  setShowIcons: (value: boolean) => void;
};

const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

type SettingsProviderProps = {
  children: ReactNode;
};

export function SettingsProvider({ children }: SettingsProviderProps) {
  const [showIcons, setShowIconsState] = useState<boolean>(true);

  useEffect(() => {
    const saved = window.localStorage.getItem('sb-show-icons');
    if (saved === 'false') {
      setShowIconsState(false);
    }
  }, []);

  const setShowIcons = (value: boolean) => {
    setShowIconsState(value);
    window.localStorage.setItem('sb-show-icons', value ? 'true' : 'false');
  };

  return (
    <SettingsContext.Provider value={{ showIcons, setShowIcons }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error('useSettings deve ser usado dentro de SettingsProvider');
  }
  return ctx;
}

