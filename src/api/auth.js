// src/api/auth.js
// Use environment variable or fallback to localhost
//const API_URL = process.env.REACT_APP_API_URL;
// console.log("API_URL:", API_URL); // Add this line
const API_URL = "http://localhost:8080/api";

export async function register(data) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    credentials: "include"
  });
  return res.text();
}

export async function login(data) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    credentials: "include"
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

// export async function logout(refreshToken, accessToken) {
//   const res = await fetch(`${API_URL}/auth/logout`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${accessToken}`,
//     },
//     body: JSON.stringify({ refreshToken }),
//   });
//   return res.text();
// }


export async function logout(refreshToken, accessToken) {
  try {
    const res = await fetch(`${API_URL}/auth/logout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ refreshToken }),
    });

    // Optional: check for status
    if (!res.ok) {
      console.warn("Logout request failed:", await res.text());
    }

    // ✅ Step 1: Remove tokens from localStorage
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");

    // ✅ Step 2: Redirect to login or home page
    window.location.href = "/login"; // or use navigate() from react-router

    return await res.text();
  } catch (err) {
    console.error("Logout error:", err);
  }
}




export async function resendVerification(email) {
  const res = await fetch(`${API_URL}/auth/resend-verification?email=${encodeURIComponent(email)}`, {
    method: "POST",
  });
  return res.text();
}

export async function getProfile(token) {
  const res = await fetch(`${API_URL}/secure/profile`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();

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
    credentials: "include"
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
export async function updateUserProfile(token, userId, data) {
  const res = await fetch(`${API_URL}/secure/admin/users/${userId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.text();
}


export async function getAuditLogs(token) {
  const res = await fetch(`${API_URL}/secure/admin/audit-logs`, {
    headers: { Authorization: `Bearer ${token}` },
    credentials: "include"
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}