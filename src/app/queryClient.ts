import { QueryClient } from "@tanstack/react-query";
import axios from "axios";

const RETRYABLE_STATUS_CODES = [408, 425, 429, 500, 502, 503, 504];

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: (failureCount, error) => {
        if (failureCount > 3) {
          return false;
        }

        if (!axios.isAxiosError(error)) {
          return false;
        }

        const status = error.response?.status;

        if (!status) {
          return true;
        }

        return RETRYABLE_STATUS_CODES.includes(status);
      },
      retryDelay: (attemptionIndex) =>
        Math.min(1000 * 2 ** attemptionIndex, 30_000),
    },
  },
});
