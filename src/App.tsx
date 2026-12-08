import CastList from "./components/CastList";
import Footer from "./components/Footer";
import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import RecommendedMovies from "./components/RecommendedMovies";
import ReviewList from "./components/ReviewList";
import Synopsis from "./components/Synopsis";
import { movies } from "./data/movies";

export default function App() {
  const mainMovie = movies[0];
  const recommendedMovies = movies.slice(1);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header movieTitle={mainMovie.title} status={mainMovie.status} />

      <main className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <MovieInfo movie={mainMovie} />
        <Synopsis
          tagline={mainMovie.tagline}
          synopsis={mainMovie.synopsis}
          highlights={mainMovie.highlights}
        />
        <CastList cast={mainMovie.cast} />
        <ReviewList reviews={mainMovie.reviews} />
        <RecommendedMovies movies={recommendedMovies} />
      </main>

      <Footer />
    </div>
  );
}
