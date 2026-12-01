import axios from "axios";

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5100/api/v1",
  withCredentials: true,
  headers: {
    Accept: "application/json",
  },
  timeout: 10_000,
});

apiClient.interceptors.request.use((config) => {
  if (typeof document !== "undefined" && config.method && !["get", "head", "options"].includes(config.method.toLowerCase())) {
    const csrf = document.cookie.split(";").map((part) => part.trim()).find((part) => part.startsWith("ehkam_csrf="))?.slice("ehkam_csrf=".length);
    if (csrf) config.headers.set("X-CSRF-Token", csrf);
  }
  return config;
});
