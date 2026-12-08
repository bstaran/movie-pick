import type { Movie } from "../types";
import {
  formatRuntime,
  getAgeRatingStyle,
  getStatusBadgeStyle,
} from "../utils/movie";

type RecommendedMoviesProps = {
  movies: Movie[];
};

export default function RecommendedMovies({ movies }: RecommendedMoviesProps) {
  const firstMovie = movies[0];
  const secondMovie = movies[1];
  const thirdMovie = movies[2];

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
        <article className="group overflow-hidden rounded-3xl border border-slate-800/90 bg-slate-900/60 transition-transform duration-300 hover:-translate-y-1 hover:border-slate-700">
          <div className="relative aspect-[3/4] overflow-hidden bg-slate-950">
            <img
              src={firstMovie.posterUrl}
              alt={`${firstMovie.title} 포스터`}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span
              className={`absolute top-4 left-4 rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-md ${getStatusBadgeStyle(
                firstMovie.status,
              )}`}
            >
              {firstMovie.status}
            </span>
          </div>
          <div className="p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={`rounded-md border px-2 py-0.5 text-xs font-semibold ${getAgeRatingStyle(
                    firstMovie.ageRating,
                  )}`}
                >
                  {firstMovie.ageRating}
                </span>
                <span className="text-xs text-slate-400">
                  {firstMovie.genres[0]} / {firstMovie.genres[1]}
                </span>
              </div>
              <span className="text-sm font-bold text-amber-300">
                ★ {firstMovie.rating.toFixed(1)}
              </span>
            </div>
            <h3 className="mt-3 text-lg font-bold text-white">
              {firstMovie.title}
            </h3>
            <p className="text-xs tracking-wider text-slate-400">
              {firstMovie.englishTitle}
            </p>
            <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-300">
              {firstMovie.synopsis}
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3 text-xs text-slate-400">
              <span>감독 {firstMovie.director}</span>
              <span>
                {firstMovie.releaseYear}년 / {formatRuntime(firstMovie.runtimeMinutes)}
              </span>
            </div>
          </div>
        </article>

        <article className="group overflow-hidden rounded-3xl border border-slate-800/90 bg-slate-900/60 transition-transform duration-300 hover:-translate-y-1 hover:border-slate-700">
          <div className="relative aspect-[3/4] overflow-hidden bg-slate-950">
            <img
              src={secondMovie.posterUrl}
              alt={`${secondMovie.title} 포스터`}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span
              className={`absolute top-4 left-4 rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-md ${getStatusBadgeStyle(
                secondMovie.status,
              )}`}
            >
              {secondMovie.status}
            </span>
          </div>
          <div className="p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={`rounded-md border px-2 py-0.5 text-xs font-semibold ${getAgeRatingStyle(
                    secondMovie.ageRating,
                  )}`}
                >
                  {secondMovie.ageRating}
                </span>
                <span className="text-xs text-slate-400">
                  {secondMovie.genres[0]} / {secondMovie.genres[1]}
                </span>
              </div>
              <span className="text-sm font-bold text-amber-300">
                ★ {secondMovie.rating.toFixed(1)}
              </span>
            </div>
            <h3 className="mt-3 text-lg font-bold text-white">
              {secondMovie.title}
            </h3>
            <p className="text-xs tracking-wider text-slate-400">
              {secondMovie.englishTitle}
            </p>
            <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-300">
              {secondMovie.synopsis}
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3 text-xs text-slate-400">
              <span>감독 {secondMovie.director}</span>
              <span>
                {secondMovie.releaseYear}년 / {formatRuntime(secondMovie.runtimeMinutes)}
              </span>
            </div>
          </div>
        </article>

        <article className="group overflow-hidden rounded-3xl border border-slate-800/90 bg-slate-900/60 transition-transform duration-300 hover:-translate-y-1 hover:border-slate-700">
          <div className="relative aspect-[3/4] overflow-hidden bg-slate-950">
            <img
              src={thirdMovie.posterUrl}
              alt={`${thirdMovie.title} 포스터`}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span
              className={`absolute top-4 left-4 rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-md ${getStatusBadgeStyle(
                thirdMovie.status,
              )}`}
            >
              {thirdMovie.status}
            </span>
          </div>
          <div className="p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={`rounded-md border px-2 py-0.5 text-xs font-semibold ${getAgeRatingStyle(
                    thirdMovie.ageRating,
                  )}`}
                >
                  {thirdMovie.ageRating}
                </span>
                <span className="text-xs text-slate-400">
                  {thirdMovie.genres[0]} / {thirdMovie.genres[1]}
                </span>
              </div>
              <span className="text-sm font-bold text-amber-300">
                ★ {thirdMovie.rating.toFixed(1)}
              </span>
            </div>
            <h3 className="mt-3 text-lg font-bold text-white">
              {thirdMovie.title}
            </h3>
            <p className="text-xs tracking-wider text-slate-400">
              {thirdMovie.englishTitle}
            </p>
            <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-300">
              {thirdMovie.synopsis}
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3 text-xs text-slate-400">
              <span>감독 {thirdMovie.director}</span>
              <span>
                {thirdMovie.releaseYear}년 / {formatRuntime(thirdMovie.runtimeMinutes)}
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
