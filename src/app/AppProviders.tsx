import {
  QueryClientProvider,
  type QueryClient,
} from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import type { ReactNode } from "react";
import { ThemeProvider } from "@/features/theme/ThemeProvider";

type AppProvidersProps = {
  children: ReactNode;
  client: QueryClient;
};

export function AppProviders({ children, client }: AppProvidersProps) {
  return (
    <QueryClientProvider client={client}>
      <ThemeProvider>{children}</ThemeProvider>
      {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />}
    </QueryClientProvider>
  );
}
