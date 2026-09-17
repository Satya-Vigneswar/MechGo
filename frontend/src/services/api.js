// src/services/api.js

const API_BASE = process.env.REACT_APP_API_BASE;
// const API_BASE = "http://127.0.0.1:8000";

export const refreshAccessToken = async () => {
  const refresh = localStorage.getItem("refresh");
  if (!refresh) {
    handleAuthFailure();
    return null;
  }

  try {
    const res = await fetch(`${API_BASE}/Register/token/refresh/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh }),
    });

    if (res.ok) {
      const data = await res.json();
      localStorage.setItem("access", data.access);
      return data.access;
    } else {
      handleAuthFailure();
      return null;
    }
  } catch (error) {
    console.error("Token refresh error:", error);
    handleAuthFailure();
    return null;
  }
};

const handleAuthFailure = () => {
  // Clear all auth data
  localStorage.removeItem("access");
  localStorage.removeItem("refresh");
  localStorage.removeItem("role");
  localStorage.removeItem("mechanic_status");
  localStorage.removeItem("admintoken");
  sessionStorage.clear();

  // Redirect to login
  window.location.href = "/Login";
};

export const fetchWithAuth = async (url, options = {}) => {
  let token = localStorage.getItem("access");

  if (!token) {
    handleAuthFailure();
    return null;
  }

  options.headers = {
    ...options.headers,
    Authorization: `Bearer ${token}`,
  };

  try {
    let res = await fetch(url, options);

    if (res.status === 401) {
      // Token expired, try to refresh
      token = await refreshAccessToken();
      if (!token) {
        return null; // refresh failed, handleAuthFailure already called
      }

      // Retry original request with new token
      options.headers.Authorization = `Bearer ${token}`;
      res = await fetch(url, options);

      // If still 401 after refresh, auth is broken
      if (res.status === 401) {
        handleAuthFailure();
        return null;
      }
    }

    return res;
  } catch (error) {
    console.error("API request error:", error);
    return null;
  }
};
