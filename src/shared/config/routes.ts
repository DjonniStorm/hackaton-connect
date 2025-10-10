import { QueryClient } from "@tanstack/react-query";

export const ROUTES = {
  main: "/",
  auth: "/auth",
  dashboard: "/dashboard",
  profile: "/profile",
};

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 3,
    },
  },
});
