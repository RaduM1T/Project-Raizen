import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import type { User } from '@/types';
import { mockUsers } from '@/lib/mockData';

interface UserState {
  users: Record<string, User>;
  currentUserId: string;
}

interface UserActions {
  setCurrentUser: (id: string) => void;
}

export const useUserStore = create<UserState & UserActions>()(
  persist(
    immer((set) => ({
      users: mockUsers,
      currentUserId: 'user-1',
      setCurrentUser: (id) => set((state) => { state.currentUserId = id; }),
    })),
    { name: 'raizen-users' }
  )
);
