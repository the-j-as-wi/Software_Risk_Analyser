
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type ScanResult = Record<string, any>;

type ScanContextType = {
  scanResult: ScanResult | null;
  setScanResult: (result: ScanResult | null) => void;
  clearScanResult: () => void;
  scanSource: string | null;
  setScanSource: (source: string | null) => void;
};

const ScanContext = createContext<ScanContextType | undefined>(undefined);

const STORAGE_KEY = "stackguard_latest_scan";

export function ScanProvider({ children }: { children: ReactNode }) {
  const [scanResult, setScanResultState] = useState<ScanResult | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved).result ?? null : null;
    } catch {
      return null;
    }
  });

  const [scanSource, setScanSource] = useState<string | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved).source ?? null : null;
    } catch {
      return null;
    }
  });

  const setScanResult = (result: ScanResult | null) => {
    setScanResultState(result);
  };

  const clearScanResult = () => {
    setScanResultState(null);
    setScanSource(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  useEffect(() => {
    if (scanResult) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          result: scanResult,
          source: scanSource,
        })
      );
    }
  }, [scanResult, scanSource]);

  return (
    <ScanContext.Provider
      value={{
        scanResult,
        setScanResult,
        clearScanResult,
        scanSource,
        setScanSource,
      }}
    >
      {children}
    </ScanContext.Provider>
  );
}

export function useScan() {
  const context = useContext(ScanContext);

  if (!context) {
    throw new Error("useScan must be used inside ScanProvider");
  }

  return context;
}
