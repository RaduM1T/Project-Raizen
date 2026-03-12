import { create } from 'zustand';
import { pickDirectory, restoreDirectory } from '@/lib/fs';

export type FsStatus = 'idle' | 'loading' | 'ready' | 'skipped' | 'error';

interface FsState {
  dirHandle: FileSystemDirectoryHandle | null;
  status: FsStatus;
  error: string | null;
}

interface FsActions {
  init: () => Promise<void>;
  pick: () => Promise<void>;
  skip: () => void;
}

export const useFsStore = create<FsState & FsActions>()((set) => ({
  dirHandle: null,
  status: 'idle',
  error: null,

  init: async () => {
    if (typeof window.showDirectoryPicker !== 'function') {
      set({ status: 'skipped' });
      return;
    }
    set({ status: 'loading', error: null });
    try {
      const handle = await restoreDirectory();
      if (handle) {
        set({ dirHandle: handle, status: 'ready' });
      } else {
        set({ status: 'idle' });
      }
    } catch {
      set({ status: 'idle' });
    }
  },

  skip: () => set({ status: 'skipped' }),

  pick: async () => {
    if (typeof window.showDirectoryPicker !== 'function') {
      set({ status: 'skipped', error: 'Your browser does not support the File System Access API. Please use Chrome or Edge.' });
      return;
    }
    set({ status: 'loading', error: null });
    try {
      const handle = await pickDirectory();
      set({ dirHandle: handle, status: 'ready' });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      set({ status: 'idle', error: message });
    }
  },
}));

// Run once at module load — outside React lifecycle, unaffected by StrictMode
useFsStore.getState().init();
