const envApiUrl = import.meta.env.VITE_API_URL;
const isLocalApi =
  typeof envApiUrl === "string" &&
  (envApiUrl.includes("localhost") || envApiUrl.includes("127.0.0.1"));

const API_URL = import.meta.env.PROD
  ? envApiUrl && !isLocalApi
    ? envApiUrl
    : "/_/backend/api"
  : envApiUrl || "/api";

function getToken() {
  return localStorage.getItem("compta_token");
}

export async function apiFetch(path, options = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_URL}${path}`, { ...options, headers });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    const error = new Error(body.error || "Erreur API");
    error.status = response.status;
    throw error;
  }

  if (response.status === 204) return null;
  return response.json();
}

export async function login(email, password, shortSession = false) {
  const headers = shortSession ? { "x-test-short-session": "true" } : {};
  const data = await apiFetch("/auth/login", {
    method: "POST",
    headers,
    body: JSON.stringify({ email, password }),
  });
  localStorage.setItem("compta_token", data.token);
  return data.user;
}

export function logoutLocal() {
  localStorage.removeItem("compta_token");
}
