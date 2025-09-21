import type { Role } from "../context/AuthContext";

export function homePath(role: Role | null | undefined): string {
  if (!role) return "/dashboard"; // fallback
  if (role === "guru") return "/teacher";
  if (role === "kepsek") return "/kepsek";
  if (role === "pengawas") return "/pengawas";
  return "/dashboard";
}
