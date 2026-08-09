import { createBrowserRouter } from "react-router";
import { EventDetailsPage, EventsPage, HomePage } from "../pages";
import { AppLayout } from "../layout";

export type Path = "/" | "/events";

export const routes = createBrowserRouter([
  {
    Component: AppLayout,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: "events",
        Component: EventsPage,
      },
      {
        path: "events/:eventId",
        Component: EventDetailsPage,
      },
    ],
  },
]);
