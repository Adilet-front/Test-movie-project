import { PopularMoviesList } from "@/features/movie-list/ui/PopularMoviesList";
import { ThemeToggle } from "@/features/theme-toggle/ui/ThemeToggle";

export default function Home() {
  return (
    <main>
      <ThemeToggle />
      <PopularMoviesList />
    </main>
  );
}
