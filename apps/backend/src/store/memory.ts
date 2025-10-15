import { User, Profile } from '../types';
import { createHash } from 'crypto';

// key by email for simple lookup
const users = new Map<string, User>();
const profiles = new Map<string, Profile>();

function idFromEmail(email: string) {
  return createHash('sha256').update(email).digest('hex').slice(0, 16);
}

export const store = {
  users,
  profiles,
  clear() {
    users.clear();
    profiles.clear();
  },
  upsertUser(email: string, name?: string) {
    const now = new Date().toISOString();
    const id = idFromEmail(email);
    const existing = users.get(email);
    const user: User = {
      id,
      email,
      name: name || existing?.name || email.split('@')[0],
      createdAt: existing?.createdAt || now,
      updatedAt: now,
      // preserve existing passwordHash when present
      passwordHash: existing?.passwordHash,
    };
    users.set(email, user);
    return user;
  },
  setPasswordHash(email: string, hash: string) {
    const u = users.get(email);
    if (u) {
      const updated: User = { ...u, passwordHash: hash, updatedAt: new Date().toISOString() };
      users.set(email, updated);
      return updated;
    }
    return null;
  },
  getByEmail(email: string) {
    return users.get(email) || null;
  },
  getById(id: string) {
    for (const u of users.values()) if (u.id === id) return u;
    return null;
  },
  updateUserById(id: string, patch: Partial<User>) {
    for (const [email, u] of users.entries()) {
      if (u.id === id) {
        const updated: User = { ...u, ...patch, updatedAt: new Date().toISOString() };
        users.set(email, updated);
        return updated;
      }
    }
    return null;
  },
};

export default store;
