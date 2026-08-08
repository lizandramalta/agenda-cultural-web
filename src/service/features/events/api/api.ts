import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.DEV
    ? "/ticketmaster"
    : import.meta.env.VITE_TICKETMASTER_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const apiKey = import.meta.env.VITE_TICKETMASTER_API_KEY;

  if (apiKey) {
    const params = new URLSearchParams(
      config.params instanceof URLSearchParams ? config.params : config.params,
    );

    params.set("countryCode", "BR");
    params.set("locale", "pt-BR");
    params.set("apikey", apiKey);
    config.params = params;
  }

  return config;
});
