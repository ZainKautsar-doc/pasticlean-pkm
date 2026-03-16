import { promises as fs } from "fs";
import path from "path";
import { PublicUser, User } from "@/types/user";

const usersFilePath = path.join(process.cwd(), "data", "users.json");

async function readUsers(): Promise<User[]> {
  const raw = await fs.readFile(usersFilePath, "utf-8");
  return JSON.parse(raw) as User[];
}

async function writeUsers(users: User[]): Promise<void> {
  await fs.writeFile(usersFilePath, JSON.stringify(users, null, 2), "utf-8");
}

function toPublicUser(user: User): PublicUser {
  const { password, ...publicUser } = user;
  return publicUser;
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export async function getUserByEmail(email: string): Promise<User | undefined> {
  const users = await readUsers();
  return users.find((user) => user.email.toLowerCase() === normalizeEmail(email));
}

export async function login(email: string, password: string): Promise<PublicUser | null> {
  const user = await getUserByEmail(email);

  if (!user) {
    return null;
  }

  if (user.password !== password) {
    return null;
  }

  return toPublicUser(user);
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export async function register(payload: RegisterPayload): Promise<PublicUser> {
  const users = await readUsers();
  const email = normalizeEmail(payload.email);

  const existing = users.find((user) => user.email.toLowerCase() === email);
  if (existing) {
    throw new Error("Email sudah terdaftar");
  }

  const nextId = users.length > 0 ? Math.max(...users.map((user) => user.id)) + 1 : 1;

  const newUser: User = {
    id: nextId,
    name: payload.name.trim(),
    email,
    password: payload.password,
    role: "warga",
    points: 0,
  };

  const updatedUsers = [...users, newUser];
  await writeUsers(updatedUsers);

  return toPublicUser(newUser);
}
