import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import api from '../api';

export interface SiteSettings {
  siteName: string;
  logo: string;
  phone: string;
  email: string;
  address: string;
  hours: string;
  socialLinks: { platform: string; url: string }[];
  footerColumns: { title: string; items: { label: string; url?: string }[] }[];
}

interface SettingsContextValue {
  settings: SiteSettings | null;
  loading: boolean;
  error: boolean;
  refresh: () => Promise<void>;
}

const SettingsContext = createContext<SettingsContextValue>({
  settings: null,
  loading: true,
  error: false,
  refresh: async () => {},
});

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchSettings = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await api.get('/settings');
      setSettings(res.data);
    } catch {
      setSettings(null);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  return (
    <SettingsContext.Provider
      value={{ settings, loading, error, refresh: fetchSettings }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
