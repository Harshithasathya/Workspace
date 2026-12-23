
const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5014/api/v1";

export interface Content {
  id: number;
  title: string;
  description?: string;
  category?: string;
  genre?: string;
  thumbnail_url?: string;
  poster_url?: string;
  duration?: number;
  release_year?: number;
  rating?: string;
  status?: string;
}

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("streamsphere_token");
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    cache: "no-store",
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || data.error || "Something went wrong");
  }

  return data as T;
}

export { API_URL };
