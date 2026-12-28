export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api";

export const ADMIN_TOKEN_KEY = "ntm_admin_token";
export const ADMIN_USER_KEY = "ntm_admin_user";

export interface StoredAdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export function getStoredAdminToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return (
      window.localStorage.getItem(ADMIN_TOKEN_KEY) ??
      window.sessionStorage.getItem(ADMIN_TOKEN_KEY)
    );
  } catch {
    return null;
  }
}

export function getStoredAdminUser(): StoredAdminUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw =
      window.localStorage.getItem(ADMIN_USER_KEY) ??
      window.sessionStorage.getItem(ADMIN_USER_KEY);
    return raw ? (JSON.parse(raw) as StoredAdminUser) : null;
  } catch {
    return null;
  }
}

export function setStoredAdminAuth(
  token: string,
  user: StoredAdminUser,
  rememberMe = true
): void {
  if (typeof window === "undefined") return;
  try {
    const primary = rememberMe ? window.localStorage : window.sessionStorage;
    const secondary = rememberMe ? window.sessionStorage : window.localStorage;
    secondary.removeItem(ADMIN_TOKEN_KEY);
    secondary.removeItem(ADMIN_USER_KEY);
    primary.setItem(ADMIN_TOKEN_KEY, token);
    primary.setItem(ADMIN_USER_KEY, JSON.stringify(user));
  } catch {
    // ignore storage errors
  }
}

export function clearStoredAdminAuth(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(ADMIN_TOKEN_KEY);
    window.localStorage.removeItem(ADMIN_USER_KEY);
    window.sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    window.sessionStorage.removeItem(ADMIN_USER_KEY);
  } catch {
    // ignore storage errors
  }
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit & { token?: string } = {}
): Promise<T> {
  const { token, headers, ...rest } = options;
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `API request failed (${res.status})`);
  }

  return res.json() as Promise<T>;
}

export async function uploadAdminImage(
  file: File,
  token: string
): Promise<string> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error("Could not read image file."));
    };
    reader.onerror = () => reject(new Error("Image read failed."));
    reader.readAsDataURL(file);
  });

  const res = await apiFetch<{ url: string }>("/admin/upload", {
    method: "POST",
    token,
    body: JSON.stringify({ filename: file.name, dataUrl }),
  });
  return res.url;
}

export async function trackWhatsAppClick(payload: {
  productId?: string | null;
  category?: string;
  source?: string;
}): Promise<void> {
  try {
    await fetch(`${API_BASE_URL}/public/analytics/whatsapp-click`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    // Non-blocking analytics call when backend is offline
  }
}
