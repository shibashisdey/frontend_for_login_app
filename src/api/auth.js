// src/api/auth.js
// Use environment variable or fallback to localhost
//const API_URL = process.env.REACT_APP_API_URL;
// console.log("API_URL:", API_URL); // Add this line
//const API_URL = "http://localhost:8080";
const API_URL = "https://secureflow-16tr.onrender.com"
export async function register(data) {
  const res = await fetch(`${API_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    credentials: "include"
  });
  return res.text();
}

export async function login(data) {
  const res = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    credentials: "include"
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function refreshToken(refreshToken) {
  const res = await fetch(`${API_URL}/api/auth/refresh-token`, {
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
  console.log("🚀 Attempting logout...");
  console.log("Tokens:", { refreshToken, accessToken });

  try {
    const res = await fetch(`${API_URL}/api/auth/logout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ refreshToken }),
    });

    const text = await res.text();
    console.log("Logout response status:", res.status);
    console.log("Response text:", text);

    if (res.ok) {
      console.log("Logout successful — clearing tokens and redirecting.");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");

      // Final redirect after request completes
      window.location.href = "/login";
    } else {
      console.warn("Logout failed:", text);
    }

    return text;
  } catch (err) {
    console.error("Logout request error:", err);
  }
}





export async function resendVerification(email) {
  const res = await fetch(`${API_URL}/api/auth/resend-verification?email=${encodeURIComponent(email)}`, {
    method: "POST",
  });
  return res.text();
}

export async function getProfile(token) {
  const res = await fetch(`${API_URL}/api/secure/profile`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();

}

export async function updateProfile(token, data) {
  const res = await fetch(`${API_URL}/api/secure/profile`, {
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
  const res = await fetch(`${API_URL}/api/secure/admin/users`, {
    headers: { Authorization: `Bearer ${token}` },
    credentials: "include"
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
export async function updateUserProfile(token, userId, data) {
  const res = await fetch(`${API_URL}/api/secure/admin/users/${userId}`, {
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
  const res = await fetch(`${API_URL}/api/secure/admin/audit-logs`, {
    headers: { Authorization: `Bearer ${token}` },
    credentials: "include"
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}