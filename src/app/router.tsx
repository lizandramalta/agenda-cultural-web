import { createBrowserRouter } from "react-router";
import { AppLayout } from "@/shared/layout";

export const router = createBrowserRouter([
  {
    Component: AppLayout,
    children: [
      {
        index: true,
        lazy: async () => {
          const { HomePage } = await import("@/pages/home/HomePage");
          return { Component: HomePage };
        },
      },
      {
        path: "events",
        lazy: async () => {
          const { EventsPage } = await import("@/pages/events/EventsPage");
          return { Component: EventsPage };
        },
      },
      {
        path: "events/:eventId",
        lazy: async () => {
          const { EventDetailsPage } = await import(
            "@/pages/event-details/EventDetailsPage"
          );
          return { Component: EventDetailsPage };
        },
      },
      {
        path: "*",
        lazy: async () => {
          const { NotFoundPage } = await import(
            "@/pages/not-found/NotFoundPage"
          );
          return { Component: NotFoundPage };
        },
      },
    ],
  },
]);
