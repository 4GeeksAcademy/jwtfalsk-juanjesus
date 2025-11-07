// src/front/js/api/ApiServices.js

const API_URL = import.meta.env.VITE_BACKEND_URL;

// ======================
// 🟢 AUTH SERVICE
// ======================

// --- SIGNUP ---
export const signup = async (userData) => {
  try {
    const response = await fetch(`${API_URL}/api/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.msg || "Error during signup");
      return false;
    }

    alert("User created successfully! You can now log in.");
    return true;
  } catch (error) {
    console.error("Signup error:", error);
    alert("There was an issue creating your account.");
    return false;
  }
};

// --- LOGIN ---
export const login = async (userData) => {
  try {
    const response = await fetch(`${API_URL}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.msg || "Invalid credentials");
      return false;
    }

    // ✅ Guardamos solo el token
    localStorage.setItem("token", data.token);
    return true;
  } catch (error) {
    console.error("Login error:", error);
    alert("Error connecting to server");
    return false;
  }
};

// --- GET PROFILE (protected route) ---
export const getProfile = async () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return null;

    const response = await fetch(`${API_URL}/api/profile`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      console.warn("Unauthorized or expired token");
      return null;
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Profile fetch error:", error);
    return null;
  }
};

// --- LOGOUT ---
export const logout = () => {
  localStorage.removeItem("token");
};

// --- CHECK AUTH ---
export const isAuthenticated = () => {
  const token = localStorage.getItem("token");
  return !!token;
};

// FAVORITES API
export const getFavorites = async () => {
  const token = localStorage.getItem("token");
  if (!token) return [];

  const response = await fetch(`${API_URL}/api/favorites`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error("Failed to fetch favorites");
  return await response.json();
};

export const addFavoriteApi = async (item) => {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("No token");

  const response = await fetch(`${API_URL}/api/favorites`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(item),
  });

  if (!response.ok) throw new Error("Failed to add favorite");
  return await response.json();
};

export const removeFavoriteApi = async (type, uid) => {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("No token");

  const response = await fetch(`${API_URL}/api/favorites/${type}/${uid}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) throw new Error("Failed to delete favorite");
  return true;
};
