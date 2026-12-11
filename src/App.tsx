import CastList from "./components/CastList";
import Footer from "./components/Footer";
import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import RecommendedMovies from "./components/RecommendedMovies";
import ReviewList from "./components/ReviewList";
import Synopsis from "./components/Synopsis";

import { useEffect, useState } from "react";
import type { LoadStatus, Movie } from "./types";

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loadStatus, setLoadStatus] = useState<LoadStatus>("loading");

  const loadMovies = async () => {
    try {
      const response = await fetch("/api/movies.json");

      if (!response.ok) {
        throw new Error("영화 데이터를 불러오는 데 실패했습니다.");
      }

      const data: Movie[] = (await response.json()) as Movie[];

      if (!Array.isArray(data)) {
        throw new Error("영화 데이터 형식이 올바르지 않습니다.");
      }

      setMovies(data);
      setLoadStatus("success");
    } catch (error) {
      console.error(error);
      setLoadStatus("error");
    }
  };

  useEffect(() => {
    loadMovies();
  }, []);

  if (loadStatus === "loading") {
    return <div>불러오는 중...</div>;
  }

  if (loadStatus === "error") {
    return (
      <div>
        <p>영화를 불러오지 못했습니다.</p>
        <button onClick={loadMovies}>다시 시도</button>
      </div>
    );
  }

  const mainMovie = movies[0];

  if (!mainMovie) {
    return <div>영화 데이터가 없습니다.</div>;
  }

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
