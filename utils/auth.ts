import { PublicUser } from "@/types/user";

const AUTH_STORAGE_KEY = "pasticlean_auth_user";

export function setAuthUser(user: PublicUser): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
}

export function getAuthUser(): PublicUser | null {
  if (typeof window === "undefined") {
    return null;
  }

  const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as PublicUser;
  } catch {
    return null;
  }
}

export function clearAuthUser(): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(AUTH_STORAGE_KEY);
}

export function getRedirectPathByRole(role: PublicUser["role"]): string {
  return role === "admin" ? "/admin/dashboard" : "/warga/dashboard";
}
