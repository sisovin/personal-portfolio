import { useAuth } from '../providers/AuthProvider';

export function useUserProfile() {
  const { user, loading } = useAuth();
  return { user, loading };
}
