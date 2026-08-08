import { Banner, Categories, FeaturedEvents, Hero } from "./sections";
import { UpcomingEvents } from "./sections/UpcomingEvents";

export function HomePage() {
  return (
    <div className="bg-surface-background-primary">
      <Hero />
      <Categories />
      <FeaturedEvents />
      <UpcomingEvents />
      <Banner />
    </div>
  );
}
