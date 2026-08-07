import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_TICKETMASTER_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const apiKey = import.meta.env.VITE_TICKETMASTER_API_KEY;
  if (apiKey) {
    config.params = {
      ...config.params,
      countryCode: "BR",
      locale: "pt-BR",
      apikey: apiKey,
    };
  }
  return config;
});
