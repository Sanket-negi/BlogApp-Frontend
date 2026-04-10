const TOKEN_KEY = 'blog_app_token';

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export function decodeJwt(token) {
  const parts = token?.split('.');
  if (!parts || parts.length < 2) {
    return null;
  }

  try {
    const payload = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const decoded = atob(payload);
    return JSON.parse(decoded);
  } catch (error) {
    return null;
  }
}

export function getUsernameFromToken() {
  const token = getToken();
  const payload = decodeJwt(token);
  return payload?.sub || payload?.username || null;
}
