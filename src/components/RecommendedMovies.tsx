import type { KeyboardEvent } from "react";
import type { Movie } from "../types";
import {
  formatRuntime,
  getAgeRatingStyle,
  getStatusBadgeStyle,
} from "../utils/movie";

type RecommendedMoviesProps = {
  movies: Movie[];
  onSelectMovie?: (id: number) => void;
};

export default function RecommendedMovies({
  movies,
  onSelectMovie,
}: RecommendedMoviesProps) {
  if (movies.length === 0) {
    return null;
  }

  return (
    <section id="recommended" className="space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">
            RECOMMENDED
          </p>
          <h2 className="mt-1 text-2xl font-bold text-white">함께 보면 좋은 영화</h2>
        </div>
        <span className="text-sm text-slate-400">추천 작품 {movies.length}편</span>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {movies.map((movie) => (
          <article
            key={movie.id}
            {...(onSelectMovie
              ? {
                  role: "button" as const,
                  tabIndex: 0,
                  "aria-label": `${movie.title} 상세 보기`,
                  onClick: () => onSelectMovie(movie.id),
                  onKeyDown: (e: KeyboardEvent) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectMovie(movie.id);
                    }
                  },
                }
              : {})}
            className={`group overflow-hidden rounded-3xl border border-slate-800/90 bg-slate-900/60 transition-transform duration-300 hover:-translate-y-1 hover:border-slate-700 ${onSelectMovie ? "cursor-pointer" : ""}`}
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-slate-950">
              <img
                src={movie.posterUrl}
                alt={`${movie.title} 포스터`}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span
                className={`absolute top-4 left-4 rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-md ${getStatusBadgeStyle(
                  movie.status,
                )}`}
              >
                {movie.status}
              </span>
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-md border px-2 py-0.5 text-xs font-semibold ${getAgeRatingStyle(
                      movie.ageRating,
                    )}`}
                  >
                    {movie.ageRating}
                  </span>
                  <span className="text-xs text-slate-400">
                    {movie.genres.join(" / ")}
                  </span>
                </div>
                <span className="text-sm font-bold text-amber-300">
                  ★ {movie.rating.toFixed(1)}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-bold text-white">{movie.title}</h3>
              <p className="text-xs tracking-wider text-slate-400">
                {movie.englishTitle}
              </p>
              <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-300">
                {movie.synopsis}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3 text-xs text-slate-400">
                <span>감독 {movie.director}</span>
                <span>
                  {movie.releaseYear}년 / {formatRuntime(movie.runtimeMinutes)}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
