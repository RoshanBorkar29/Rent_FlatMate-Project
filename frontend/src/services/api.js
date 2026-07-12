const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

const ACCESS_TOKEN_KEY = "access_token";
const USER_NAME_KEY = "user_name";
const USER_ROLE_KEY = "user_role";

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const message = typeof data === "string" ? data : data?.detail || data?.message || "Request failed";
    throw new Error(message);
  }

  return data;
}

export function getApiBaseUrl() {
  return API_BASE_URL;
}

export function getStoredAccessToken() {
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function getStoredUserName() {
  return localStorage.getItem(USER_NAME_KEY);
}

export function getStoredUserRole() {
  return localStorage.getItem(USER_ROLE_KEY);
}

export function setAuthSession({ accessToken, userName, userRole }) {
  if (accessToken) {
    localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  }

  if (userName) {
    localStorage.setItem(USER_NAME_KEY, userName);
  }

  if (userRole) {
    localStorage.setItem(USER_ROLE_KEY, userRole);
  }

  window.dispatchEvent(new Event("auth-change"));
}

export function clearAuthSession() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(USER_NAME_KEY);
  localStorage.removeItem(USER_ROLE_KEY);
  window.dispatchEvent(new Event("auth-change"));
}

export async function fetchCurrentUser(accessToken = getStoredAccessToken()) {

  if (!accessToken) {
    return null;
  }

  return apiRequest("/auth/me", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
}