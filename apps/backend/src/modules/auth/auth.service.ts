import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { store } from '../../store/memory';
import { JWT_SECRET } from '../../config/env';
import { User } from '../../types';

const STATIC_HASHED_PASSWORD = bcrypt.hashSync('password', 8);

export const authService = {
  login: async (email: string, password?: string) => {
    // require valid email
    if (!email.includes('@')) return null;

    // require password for login
    if (!password) return null;

    // find existing user
    const existing = store.getByEmail(email);
    if (!existing || !existing.passwordHash) return null;

    const ok = await bcrypt.compare(password, existing.passwordHash);
    if (!ok) return null;

    // upsert (refresh timestamps)
    const user = store.upsertUser(email);

    const token = jwt.sign({ sub: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });

    return { token, user };
  },
  me: (tokenPayload: any) => {
    if (!tokenPayload) return null;
    const email = tokenPayload.email || tokenPayload.sub;
    if (!email) return null;
    return store.getByEmail(email) || null;
  },
  findByEmail: (email: string) => {
    return store.getByEmail(email) || null;
  },
  register: (input: { firstName: string; lastName: string; email: string; password: string }) => {
    // hash password and create user record
    const user = store.upsertUser(input.email, `${input.firstName} ${input.lastName}`);
    const hash = bcrypt.hashSync(input.password, 8);
    store.setPasswordHash(input.email, hash);
    return store.getByEmail(input.email) as User;
  },
};

export default authService;
