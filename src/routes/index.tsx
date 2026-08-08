import { createBrowserRouter } from "react-router";
import { EventsPage, HomePage } from "../pages";
import { AppLayout } from "../layout";

export type Path = "/" | "/events" | "/favorites" | "/subscriptions";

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
    ],
  },
]);
