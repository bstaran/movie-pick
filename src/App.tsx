import CastList from "./components/CastList";
import Footer from "./components/Footer";
import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import RecommendedMovies from "./components/RecommendedMovies";
import ReviewList from "./components/ReviewList";
import ReviewForm from "./components/ReviewForm";
import Synopsis from "./components/Synopsis";
import MovieList from "./components/MovieList";
import SearchBar from "./components/SearchBar";
import GenreFilter from "./components/GenreFilter";

import { useEffect, useState } from "react";
import type {
  Genre,
  LoadStatus,
  Movie,
  Review,
  ReviewInput,
} from "./types";

const FAVORITES_STORAGE_KEY = "movie-pick-favorites";

function getInitialFavoriteIds(): number[] {
  try {
    const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!saved) return [];

    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter((id): id is number => typeof id === "number");
  } catch {
    return [];
  }
}

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [loadStatus, setLoadStatus] = useState<LoadStatus>("loading");
  const [keyword, setKeyword] = useState<string>("");
  const [genre, setGenre] = useState<Genre | "전체">("전체");
  const [favoriteIds, setFavoriteIds] = useState<number[]>(
    getInitialFavoriteIds,
  );
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const normalizedKeyword = keyword.trim().toLowerCase();

  const visibleMovies = movies.filter((movie) => {
    const matchesKeyword =
      movie.title.toLowerCase().includes(normalizedKeyword) ||
      movie.englishTitle.toLowerCase().includes(normalizedKeyword);

    const matchesGenre = genre === "전체" || movie.genres.includes(genre);
    const matchesFavorite =
      !showFavoritesOnly || favoriteIds.includes(movie.id);

    return matchesKeyword && matchesGenre && matchesFavorite;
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

  const toggleFavorite = (id: number) => {
    setFavoriteIds((prev) =>
      prev.includes(id)
        ? prev.filter((favoriteId) => favoriteId !== id)
        : [...prev, id],
    );
  };

  const handleFavoritesClick = () => {
    setSelectedId(null);
    setShowFavoritesOnly((prev) => !prev);
  };

  const addReview = (movieId: number, input: ReviewInput) => {
    const newReview: Review = {
      id: Date.now(),
      author: input.author,
      rating: input.rating,
      date: new Date().toISOString().slice(0, 10),
      comment: input.comment,
      isVerified: false,
    };

    setMovies((prev) =>
      prev.map((movie) =>
        movie.id === movieId
          ? { ...movie, reviews: [...movie.reviews, newReview] }
          : movie,
      ),
    );
  };

  useEffect(() => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
  }, [favoriteIds]);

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
      <Header
        movieTitle={headerMovie.title}
        status={headerMovie.status}
        favoriteCount={favoriteIds.length}
        isFavoritesActive={showFavoritesOnly}
        onFavoritesClick={handleFavoritesClick}
      />

      <main className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {selectedMovie ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/60 px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800 hover:text-white"
              >
                ← 목록으로
              </button>
              <button
                type="button"
                aria-pressed={favoriteIds.includes(selectedMovie.id)}
                onClick={() => toggleFavorite(selectedMovie.id)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  favoriteIds.includes(selectedMovie.id)
                    ? "border-rose-400/40 bg-rose-500/15 text-rose-300 hover:bg-rose-500/25"
                    : "border-slate-700 bg-slate-800/60 text-slate-200 hover:border-rose-400/40 hover:text-rose-300"
                }`}
              >
                {favoriteIds.includes(selectedMovie.id)
                  ? "♥ 찜 해제"
                  : "♡ 찜하기"}
              </button>
            </div>
            <MovieInfo movie={selectedMovie} />
            <Synopsis
              tagline={selectedMovie.tagline}
              synopsis={selectedMovie.synopsis}
              highlights={selectedMovie.highlights}
            />
            <CastList cast={selectedMovie.cast} />
            <ReviewList reviews={selectedMovie.reviews} />
            <ReviewForm
              key={selectedMovie.id}
              onSubmitReview={(input) => addReview(selectedMovie.id, input)}
            />
            <RecommendedMovies
              movies={movies.filter((movie) => movie.id !== selectedMovie.id)}
              onSelectMovie={setSelectedId}
            />
          </>
        ) : selectedId !== null ? (
          <div>
            <p>선택한 영화를 찾을 수 없습니다.</p>
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/60 px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800 hover:text-white"
            >
              ← 목록으로
            </button>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-4 rounded-3xl border border-slate-800/80 bg-slate-900/60 p-5 sm:p-6">
              <SearchBar keyword={keyword} onKeywordChange={setKeyword} />
              <GenreFilter genre={genre} onGenreChange={setGenre} />
            </div>

            {visibleMovies.length === 0 ? (
              <p>
                {showFavoritesOnly && favoriteIds.length === 0
                  ? "찜한 영화가 없습니다."
                  : "검색 결과가 없습니다."}
              </p>
            ) : (
              <MovieList
                movies={visibleMovies}
                onSelectMovie={setSelectedId}
                favoriteIds={favoriteIds}
                onToggleFavorite={toggleFavorite}
              />
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
