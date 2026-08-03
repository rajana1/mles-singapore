import { siteConfig } from "@/config/site";

export const AUTH_STORAGE_KEY = "mles-auth";

export type AuthRole = "administrator" | "parent" | "teacher" | "student";

export interface AuthSession {
  email: string;
  role: AuthRole;
}

export function getPortalPath(role: AuthRole): string {
  const paths: Record<AuthRole, string> = {
    administrator: "/portal/admin",
    parent: "/portal/parent",
    teacher: "/portal/teacher",
    student: "/portal/student",
  };
  return paths[role];
}

export function getRoleLabel(role: AuthRole): string {
  const labels: Record<AuthRole, string> = {
    administrator: "Administrator",
    parent: "Parent",
    teacher: "Teacher",
    student: "Student",
  };
  return labels[role];
}

export function getAuthSession(): AuthSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthSession;
  } catch {
    return null;
  }
}

export function setAuthSession(session: AuthSession): void {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
}

export function clearAuthSession(): void {
  localStorage.removeItem(AUTH_STORAGE_KEY);
}

export function validateDemoLogin(
  email: string,
  password: string,
): AuthSession | null {
  const accounts = Object.values(siteConfig.demoAccounts);
  const match = accounts.find(
    (a) => a.email === email && a.password === password,
  );
  if (!match) return null;
  return { email: match.email, role: match.role as AuthRole };
}

export function exportCsv(
  filename: string,
  headers: string[],
  rows: (string | number)[][],
): void {
  const escape = (val: string | number) =>
    `"${String(val).replace(/"/g, '""')}"`;
  const csv = [
    headers.map(escape).join(","),
    ...rows.map((row) => row.map(escape).join(",")),
  ].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
