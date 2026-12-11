import CastList from "./components/CastList";
import Footer from "./components/Footer";
import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import RecommendedMovies from "./components/RecommendedMovies";
import ReviewList from "./components/ReviewList";
import Synopsis from "./components/Synopsis";
import MovieList from "./components/MovieList";
import SearchBar from "./components/SearchBar";
import GenreFilter from "./components/GenreFilter";

import { useEffect, useState } from "react";
import type { Genre, LoadStatus, Movie } from "./types";

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [loadStatus, setLoadStatus] = useState<LoadStatus>("loading");
  const [keyword, setKeyword] = useState<string>("");
  const [genre, setGenre] = useState<Genre | "전체">("전체");

  const normalizedKeyword = keyword.trim().toLowerCase();

  const visibleMovies = movies.filter((movie) => {
    const matchesKeyword =
      movie.title.toLowerCase().includes(normalizedKeyword) ||
      movie.englishTitle.toLowerCase().includes(normalizedKeyword);

    const matchesGenre = genre === "전체" || movie.genres.includes(genre);

    return matchesKeyword && matchesGenre;
  });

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

  const selectedMovie = movies.find((movie) => movie.id === selectedId);
  const headerMovie = selectedMovie ?? mainMovie;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header movieTitle={headerMovie.title} status={headerMovie.status} />

      <main className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {selectedMovie ? (
          <>
            <button type="button" onClick={() => setSelectedId(null)}>
              목록으로
            </button>
            <MovieInfo movie={selectedMovie} />
            <Synopsis
              tagline={selectedMovie.tagline}
              synopsis={selectedMovie.synopsis}
              highlights={selectedMovie.highlights}
            />
            <CastList cast={selectedMovie.cast} />
            <ReviewList reviews={selectedMovie.reviews} />
            <RecommendedMovies
              movies={movies.filter((movie) => movie.id !== selectedMovie.id)}
              onSelectMovie={setSelectedId}
            />
          </>
        ) : selectedId !== null ? (
          <div>
            <p>선택한 영화를 찾을 수 없습니다.</p>
            <button type="button" onClick={() => setSelectedId(null)}>
              목록으로
            </button>
          </div>
        ) : (
          <>
            <SearchBar keyword={keyword} onKeywordChange={setKeyword} />
            <GenreFilter genre={genre} onGenreChange={setGenre} />

            {visibleMovies.length === 0 ? (
              <p>검색 결과가 없습니다.</p>
            ) : (
              <MovieList movies={visibleMovies} onSelectMovie={setSelectedId} />
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
