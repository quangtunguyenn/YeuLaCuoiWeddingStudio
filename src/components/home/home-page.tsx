import { HomeView } from "./home-view";

async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function HomePage() {
  const year = await getCurrentYear();
  return <HomeView year={year} />;
}
