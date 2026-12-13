import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, type StudentProfile } from '@/db/database';
import { getActiveProfileId, setActiveProfileId } from '@/db/repositories/profileRepo';

interface ProfileContextValue {
  profileId: string | null;
  profile: StudentProfile | undefined;
  profiles: StudentProfile[];
  isLoadingProfiles: boolean;
  setActiveProfile: (id: string | null) => void;
}

const ProfileContext = createContext<ProfileContextValue | null>(null);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [storedProfileId, setStoredProfileId] = useState<string | null>(() =>
    getActiveProfileId(),
  );

  const profiles = useLiveQuery(() => db.profiles.orderBy('updatedAt').reverse().toArray(), []);

  // ID lama di localStorage bisa menunjuk profil yang sudah dihapus: abaikan
  // tanpa side effect, dan biarkan pemilihan berikutnya menimpanya.
  const profileId =
    storedProfileId && profiles?.some((item) => item.id === storedProfileId)
      ? storedProfileId
      : null;

  const profile = useLiveQuery(
    () => (profileId ? db.profiles.get(profileId) : undefined),
    [profileId],
  );

  const setActiveProfile = useCallback((id: string | null) => {
    setActiveProfileId(id);
    setStoredProfileId(id);
  }, []);

  const value = useMemo<ProfileContextValue>(
    () => ({
      profileId,
      profile: profile ?? undefined,
      profiles: profiles ?? [],
      isLoadingProfiles: profiles === undefined,
      setActiveProfile,
    }),
    [profileId, profile, profiles, setActiveProfile],
  );

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile(): ProfileContextValue {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile harus digunakan di dalam ProfileProvider');
  }
  return context;
}
