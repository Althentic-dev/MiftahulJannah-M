import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { STORAGE_KEYS } from '@/lib/storage';

interface TeacherModeState {
  pinHash: string | null;
  unlocked: boolean;
}

interface TeacherModeContextValue extends TeacherModeState {
  hasPin: boolean;
  unlock: (pin: string) => Promise<boolean>;
  lock: () => void;
  setPin: (pin: string) => Promise<void>;
  removePin: () => void;
  reset: () => void;
}

const DEFAULT_STATE: TeacherModeState = { pinHash: null, unlocked: false };

const TeacherModeContext = createContext<TeacherModeContextValue | null>(null);

function readState(): TeacherModeState {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.teacherMode);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<TeacherModeState>;
    return {
      pinHash: typeof parsed.pinHash === 'string' ? parsed.pinHash : null,
      unlocked: parsed.unlocked === true,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

/** SHA-256 PIN dengan salt aplikasi; hanya hash yang disimpan di localStorage. */
export async function hashPin(pin: string): Promise<string> {
  const data = new TextEncoder().encode(`harmoni-sekitar::${pin}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

export function TeacherModeProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<TeacherModeState>(readState);

  const persist = useCallback((next: TeacherModeState) => {
    setState(next);
    localStorage.setItem(STORAGE_KEYS.teacherMode, JSON.stringify(next));
  }, []);

  const unlock = useCallback(
    async (pin: string) => {
      if (!state.pinHash) {
        persist({ ...state, unlocked: true });
        return true;
      }
      const hash = await hashPin(pin);
      if (hash !== state.pinHash) return false;
      persist({ ...state, unlocked: true });
      return true;
    },
    [state, persist],
  );

  const lock = useCallback(() => {
    persist({ ...state, unlocked: false });
  }, [state, persist]);

  const setPin = useCallback(
    async (pin: string) => {
      const pinHash = await hashPin(pin);
      persist({ pinHash, unlocked: true });
    },
    [persist],
  );

  const removePin = useCallback(() => {
    persist({ pinHash: null, unlocked: true });
  }, [persist]);

  const reset = useCallback(() => {
    localStorage.removeItem(STORAGE_KEYS.teacherMode);
    setState(DEFAULT_STATE);
  }, []);

  const value = useMemo<TeacherModeContextValue>(
    () => ({
      ...state,
      hasPin: Boolean(state.pinHash),
      unlock,
      lock,
      setPin,
      removePin,
      reset,
    }),
    [state, unlock, lock, setPin, removePin, reset],
  );

  return <TeacherModeContext.Provider value={value}>{children}</TeacherModeContext.Provider>;
}

export function useTeacherMode(): TeacherModeContextValue {
  const context = useContext(TeacherModeContext);
  if (!context) {
    throw new Error('useTeacherMode harus digunakan di dalam TeacherModeProvider');
  }
  return context;
}
