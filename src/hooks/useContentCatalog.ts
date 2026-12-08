import { useEffect, useSyncExternalStore } from 'react';
import { contentRepository } from '../services/contentRepository';

/**
 * Subscribes a view to the shared data-driven content repository and triggers
 * an opt-in remote CMS sync when Supabase env variables are configured.
 */
export function useContentCatalogVersion(): number {
  useEffect(() => {
    void contentRepository.syncFromRemoteCMS();
  }, []);

  return useSyncExternalStore(
    (onStoreChange) => contentRepository.subscribe(onStoreChange),
    () => contentRepository.getSnapshotVersion(),
    () => contentRepository.getSnapshotVersion()
  );
}
