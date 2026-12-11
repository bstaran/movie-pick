import type { Movie } from "../types";
import { calculateAverageRating, getStatusBadgeStyle } from "../utils/movie";

type MovieCardProps = {
  movie: Movie;
  onSelectMovie: (id: number) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
};

export default function MovieCard({
  movie,
  onSelectMovie,
  isFavorite,
  onToggleFavorite,
}: MovieCardProps) {
  const averageRating = calculateAverageRating(movie.reviews);

  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={`${movie.title} 상세 보기`}
      onClick={() => onSelectMovie(movie.id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelectMovie(movie.id);
        }
      }}
      className="group cursor-pointer overflow-hidden rounded-3xl border border-slate-800/90 bg-slate-900/60 transition duration-300 hover:-translate-y-1 hover:border-slate-700 hover:shadow-xl hover:shadow-cyan-950/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-cyan-600 via-indigo-700 to-slate-900">
        <img
          src={movie.posterUrl}
          alt={`${movie.title} 포스터`}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span
          className={`absolute top-4 left-4 rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-md ${getStatusBadgeStyle(movie.status)}`}
        >
          {movie.status}
        </span>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-lg font-bold text-white">
              {movie.title}
            </h3>
            <p className="mt-0.5 truncate text-xs tracking-wider text-slate-400">
              {movie.englishTitle}
            </p>
          </div>
          <button
            type="button"
            aria-pressed={isFavorite}
            aria-label={`${movie.title} ${isFavorite ? "찜 해제" : "찜하기"}`}
            onClick={(event) => {
              event.stopPropagation();
              onToggleFavorite(movie.id);
            }}
            onKeyDown={(event) => event.stopPropagation()}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-lg leading-none transition-colors ${
              isFavorite
                ? "border-rose-400/40 bg-rose-500/15 text-rose-300"
                : "border-slate-700 bg-slate-800/60 text-slate-300 hover:border-rose-400/40 hover:text-rose-300"
            }`}
          >
            {isFavorite ? "♥" : "♡"}
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-800 pt-3">
          <span className="truncate text-xs text-slate-400">
            {movie.genres.join(" / ")}
          </span>
          {movie.reviews.length === 0 ? (
            <span className="shrink-0 text-xs text-slate-500">리뷰 없음</span>
          ) : (
            <span className="shrink-0 text-sm font-bold text-amber-300">
              ★ {averageRating.toFixed(1)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
