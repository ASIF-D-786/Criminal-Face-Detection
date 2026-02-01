import api from "../api/axios";

export const login = async (username, password) => {
  const response = await api.post("/api/auth/login", {
    username,
    password,
  });

  const { token, role } = response.data;
  localStorage.setItem("token", token);
  localStorage.setItem("role", role);

  return role;
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
};

export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

export const getRole = () => {
  return localStorage.getItem("role");
};