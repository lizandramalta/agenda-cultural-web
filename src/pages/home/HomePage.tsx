import {
  Banner,
  Categories,
  FeaturedEvents,
  Hero,
  UpcomingEvents,
} from "./sections";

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
