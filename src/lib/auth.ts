/* Temporary hard-coded admin login. Replace with the real auth API later. */

export const ADMIN_CREDENTIALS = {
  username: "admin",
  password: "Ino@1405",
} as const;

const KEY = "ino-admin-session";

export type Session = { username: string; name: string; at: number; remember: boolean };

export function signIn(username: string, password: string, remember: boolean): Session | null {
  if (username.trim().toLowerCase() !== ADMIN_CREDENTIALS.username || password !== ADMIN_CREDENTIALS.password) return null;
  const session: Session = { username: ADMIN_CREDENTIALS.username, name: "مدیر ارشد", at: Date.now(), remember };
  (remember ? localStorage : sessionStorage).setItem(KEY, JSON.stringify(session));
  return session;
}

export function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(KEY) ?? sessionStorage.getItem(KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Session;
  } catch {
    return null;
  }
}

export const SESSION_KEY = KEY;
export function readSessionRaw() {
  return localStorage.getItem(KEY) ?? sessionStorage.getItem(KEY);
}

export function signOut() {
  localStorage.removeItem(KEY);
  sessionStorage.removeItem(KEY);
}
