import type { ID } from './common';

export interface User {
  id: ID;
  name: string;
  email: string;
  avatarUrl?: string;
  color: string;
}
