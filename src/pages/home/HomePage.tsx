import {
  Banner,
  Categories,
  FeaturedEvents,
  Hero,
  UpcomingEvents,
} from "./sections";
export function HomePage() {
  return (
    <div>
      <Hero />
      <Categories />
      <FeaturedEvents />
      <UpcomingEvents />
      <Banner />
    </div>
  );
}
