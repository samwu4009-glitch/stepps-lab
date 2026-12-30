const configuredApiBase = import.meta.env.VITE_API_BASE_URL?.trim() ?? '';

export const API_BASE_URL = configuredApiBase.replace(/\/+$/, '');
export const API_MODE_AVAILABLE =
  import.meta.env.VITE_STATIC_SITE !== 'true' || Boolean(API_BASE_URL);

export function apiUrl(path: string): string {
  return `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}
