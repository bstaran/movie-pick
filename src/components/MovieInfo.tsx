import type { Movie } from "../types";
import {
  calculateAverageRating,
  formatRuntime,
  formatStarRating,
  getAgeRatingStyle,
  getStatusBadgeStyle,
} from "../utils/movie";

type MovieInfoProps = {
  movie: Movie;
};

export default function MovieInfo({ movie }: MovieInfoProps) {
  const averageRating = calculateAverageRating(movie.reviews);
  const formattedRuntime = formatRuntime(movie.runtimeMinutes);
  const statusStyle = getStatusBadgeStyle(movie.status);
  const ageRatingStyle = getAgeRatingStyle(movie.ageRating);
  const isNowShowing = movie.status === "상영중";

  return (
    <section
      id="info"
      className="relative overflow-hidden rounded-3xl border border-slate-800/90 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-6 shadow-2xl sm:p-8 lg:p-10"
    >
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-[290px_1fr] lg:gap-12">
        <div className="mx-auto w-full max-w-[290px]">
          <div className="overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900 shadow-2xl shadow-cyan-950/40">
            <img
              src={movie.posterUrl}
              alt={`${movie.title} 공식 포스터`}
              className="aspect-[2/3] w-full object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusStyle}`}
            >
              {movie.status}
            </span>
            <span
              className={`rounded-full border px-3 py-1 text-xs font-semibold ${ageRatingStyle}`}
            >
              {movie.ageRating} 관람가
            </span>
            <span className="rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-200">
              {movie.genres[0]}
            </span>
            <span className="rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-200">
              {movie.genres[1]}
            </span>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-cyan-300 uppercase">
              {movie.englishTitle}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {movie.title}
            </h1>
            <p className="mt-3 text-base text-slate-300 sm:text-lg">
              "{movie.tagline}"
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
              <p className="text-xs text-slate-400">개봉 연도</p>
              <p className="mt-1 text-base font-bold text-white">
                {movie.releaseYear}년
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
              <p className="text-xs text-slate-400">상영 시간</p>
              <p className="mt-1 text-base font-bold text-white">
                {formattedRuntime}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
              <p className="text-xs text-slate-400">감독</p>
              <p className="mt-1 text-base font-bold text-white">
                {movie.director}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
              <p className="text-xs text-slate-400">평균 평점</p>
              <p className="mt-1 text-base font-bold text-amber-300">
                {averageRating} / 5.0
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800/80 bg-slate-900/60 px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="text-lg tracking-wider text-amber-400">
                {formatStarRating(averageRating)}
              </span>
              <span className="text-sm text-slate-300">
                관람객 리뷰 {movie.reviews.length}건 기준
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#reviews"
                className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors ${
                  isNowShowing
                    ? "bg-cyan-400 text-slate-950 hover:bg-cyan-300"
                    : "bg-slate-700 text-slate-200 hover:bg-slate-600"
                }`}
              >
                {isNowShowing ? "관람객 리뷰 보기" : "상영 정보 확인"}
              </a>
              <a
                href="#recommended"
                className="rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
              >
                비슷한 영화 탐색
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
