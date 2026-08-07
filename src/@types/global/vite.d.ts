interface ImportMetaEnv {
  readonly VITE_TICKETMASTER_API_URL: string;
  readonly VITE_TICKETMASTER_API_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
