export interface User {
  id: string;
  email: string;
  name: string;
  // bcrypt hashed password (optional)
  passwordHash?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Profile {
  id: string;
  userId: string;
  displayName?: string;
  bio?: string;
}

export interface LoginPayload {
  email: string;
  password?: string;
}
