// src/api/auth.js
const API_URL = "http://localhost:8080/api";

export async function register(data) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.text();
}

export async function login(data) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function refreshToken(refreshToken) {
  const res = await fetch(`${API_URL}/auth/refresh-token`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function logout(refreshToken, accessToken) {
  const res = await fetch(`${API_URL}/auth/logout`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ refreshToken }),
  });
  return res.text();
}

export async function resendVerification(email) {
  const res = await fetch(`${API_URL}/auth/resend-verification?email=${encodeURIComponent(email)}`, {
    method: "POST",
  });
  return res.text();
}

export async function getProfile(token) {
  const res = await fetch(`${API_URL}/secure/hello`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(await res.text());
  return res.text();
}

export async function updateProfile(token, data) {
  const res = await fetch(`${API_URL}/secure/profile`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  return res.text();
}

// Admin endpoints
export async function getAllUsers(token) {
  const res = await fetch(`${API_URL}/secure/admin/users`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getAuditLogs(token) {
  const res = await fetch(`${API_URL}/secure/admin/audit-logs`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}