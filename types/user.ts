export type UserRole = "admin" | "warga";

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  points: number;
}

export type PublicUser = Omit<User, "password">;
