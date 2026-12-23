export type LocalProfile = { name: string; photo: string | null };

export const CITIZEN_PROFILE_KEY = "siaga_profile";
export const ADMIN_PROFILE_EMAIL = "admin@siaga.com";
export const ADMIN_SESSION_KEY = "siaga_admin_authenticated";

export function getLocalProfile(key: string, fallbackName: string): LocalProfile {
  if (typeof window === "undefined") return { name: fallbackName, photo: null };
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return { name: fallbackName, photo: null };
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object") return { name: fallbackName, photo: null };
    const profile = value as Partial<LocalProfile>;
    return {
      name: typeof profile.name === "string" && profile.name.trim() ? profile.name : fallbackName,
      photo: typeof profile.photo === "string" ? profile.photo : null,
    };
  } catch {
    return { name: fallbackName, photo: null };
  }
}

export function saveLocalProfile(key: string, profile: LocalProfile): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(key, JSON.stringify({ name: profile.name.trim(), photo: profile.photo }));
    window.dispatchEvent(new Event("siaga:profile-changed"));
    return true;
  } catch {
    return false;
  }
}

export function adminProfileKey(email = ADMIN_PROFILE_EMAIL) {
  return `siaga_admin_profile:${email.toLowerCase()}`;
}
