import { useCallback } from 'react';

import { loadMemberProfile } from '@/features/profile/services/profileService';
import type { MemberProfile } from '@/features/profile/types/MemberProfile';
import { useLocalCatalog } from '@/shared/hooks/useLocalCatalog';

export function useMemberProfile() {
  const loader = useCallback(async (): Promise<MemberProfile | null> => {
    await loadMemberProfile();
    return null;
  }, []);
  const catalog = useLocalCatalog(loader);
  return {
    status: catalog.status,
    errorMessage: catalog.errorMessage,
    reload: catalog.reload,
    profile: catalog.data,
  };
}
