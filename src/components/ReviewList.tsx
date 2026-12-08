import type { Review } from "../types";
import { calculateAverageRating, formatStarRating } from "../utils/movie";

type ReviewListProps = {
  reviews: Review[];
};

export default function ReviewList({ reviews }: ReviewListProps) {
  const averageRating = calculateAverageRating(reviews);
  const firstReview = reviews[0];
  const secondReview = reviews[1];
  const thirdReview = reviews[2];
  const fourthReview = reviews[3];

  return (
    <section id="reviews" className="space-y-5">
      <div className="flex flex-col gap-4 rounded-3xl border border-slate-800/80 bg-slate-900/60 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">
            REVIEWS
          </p>
          <h2 className="mt-1 text-2xl font-bold text-white">
            관람객 리뷰 및 평점
          </h2>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-950/80 px-5 py-3">
          <div>
            <p className="text-xs text-slate-400">평균 평점</p>
            <p className="text-2xl font-extrabold text-amber-300">
              {averageRating}
              <span className="ml-1 text-sm font-medium text-slate-400">
                / 5.0
              </span>
            </p>
          </div>
          <div className="h-9 w-px bg-slate-800" />
          <div>
            <p className="text-base tracking-wider text-amber-400">
              {formatStarRating(averageRating)}
            </p>
            <p className="text-xs text-slate-400">
              전체 리뷰 {reviews.length}개
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <article
          className={`rounded-2xl border p-6 ${
            firstReview.rating >= 4.7
              ? "border-amber-400/30 bg-slate-900/90"
              : "border-slate-800 bg-slate-900/50"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="font-bold text-white">{firstReview.author}</span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  firstReview.isVerified
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "bg-slate-800 text-slate-400"
                }`}
              >
                {firstReview.isVerified ? "실관람객" : "일반 리뷰"}
              </span>
            </div>
            <span className="text-xs text-slate-400">{firstReview.date}</span>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className="text-sm text-amber-400">
              {formatStarRating(firstReview.rating)}
            </span>
            <span className="text-sm font-bold text-amber-300">
              {firstReview.rating.toFixed(1)}
            </span>
          </div>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            {firstReview.comment}
          </p>
        </article>

        <article
          className={`rounded-2xl border p-6 ${
            secondReview.rating >= 4.7
              ? "border-amber-400/30 bg-slate-900/90"
              : "border-slate-800 bg-slate-900/50"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="font-bold text-white">
                {secondReview.author}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  secondReview.isVerified
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "bg-slate-800 text-slate-400"
                }`}
              >
                {secondReview.isVerified ? "실관람객" : "일반 리뷰"}
              </span>
            </div>
            <span className="text-xs text-slate-400">{secondReview.date}</span>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className="text-sm text-amber-400">
              {formatStarRating(secondReview.rating)}
            </span>
            <span className="text-sm font-bold text-amber-300">
              {secondReview.rating.toFixed(1)}
            </span>
          </div>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            {secondReview.comment}
          </p>
        </article>

        <article
          className={`rounded-2xl border p-6 ${
            thirdReview.rating >= 4.7
              ? "border-amber-400/30 bg-slate-900/90"
              : "border-slate-800 bg-slate-900/50"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="font-bold text-white">{thirdReview.author}</span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  thirdReview.isVerified
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "bg-slate-800 text-slate-400"
                }`}
              >
                {thirdReview.isVerified ? "실관람객" : "일반 리뷰"}
              </span>
            </div>
            <span className="text-xs text-slate-400">{thirdReview.date}</span>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className="text-sm text-amber-400">
              {formatStarRating(thirdReview.rating)}
            </span>
            <span className="text-sm font-bold text-amber-300">
              {thirdReview.rating.toFixed(1)}
            </span>
          </div>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            {thirdReview.comment}
          </p>
        </article>

        <article
          className={`rounded-2xl border p-6 ${
            fourthReview.rating >= 4.7
              ? "border-amber-400/30 bg-slate-900/90"
              : "border-slate-800 bg-slate-900/50"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="font-bold text-white">
                {fourthReview.author}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  fourthReview.isVerified
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "bg-slate-800 text-slate-400"
                }`}
              >
                {fourthReview.isVerified ? "실관람객" : "일반 리뷰"}
              </span>
            </div>
            <span className="text-xs text-slate-400">{fourthReview.date}</span>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className="text-sm text-amber-400">
              {formatStarRating(fourthReview.rating)}
            </span>
            <span className="text-sm font-bold text-amber-300">
              {fourthReview.rating.toFixed(1)}
            </span>
          </div>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            {fourthReview.comment}
          </p>
        </article>
      </div>
    </section>
  );
}
