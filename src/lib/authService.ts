import { supabase } from "@/lib/supabase";
import type { AdminUser } from "@/types/admin";

function initials(name: string, email: string): string {
  const source = name.trim() || email.split("@")[0];
  return source.split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() || "").join("");
}

function mapUser(user: { id: string; email?: string; user_metadata?: Record<string, unknown> }): AdminUser {
  const name = String(user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split("@")[0] || "Admin");
  return {
    id: user.id, name, email: user.email || "", role: String(user.user_metadata?.role || "Admin Nafas Digital"), initials: initials(name, user.email || ""),
  };
}

export const authService = {
  async login(email: string, password: string): Promise<AdminUser> {
    const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error || !data.user) throw new Error("Email atau password salah.");
    return mapUser(data.user);
  },
  async logout(): Promise<void> {
    const { error } = await supabase.auth.signOut();
    if (error) throw new Error("Gagal keluar dari sesi.");
  },
  async getSession(): Promise<AdminUser | null> {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw new Error("Gagal memeriksa sesi admin.");
    return data.session?.user ? mapUser(data.session.user) : null;
  },
  async isAuthenticated(): Promise<boolean> {
    return Boolean(await this.getSession());
  },
};
