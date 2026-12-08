import type { AgeRating, Review, ShowStatus } from "../types";

export function formatRuntime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours === 0) {
    return `${remainingMinutes}분`;
  }

  return `${hours}시간 ${remainingMinutes}분`;
}

export function calculateAverageRating(reviews: Review[]): number {
  if (reviews.length === 0) {
    return 0;
  }

  const total = reviews.reduce((sum, review) => sum + review.rating, 0);
  return Number((total / reviews.length).toFixed(1));
}

export function getStatusBadgeStyle(status: ShowStatus): string {
  if (status === "상영중") {
    return "bg-emerald-500/15 text-emerald-300 border-emerald-400/30";
  }

  if (status === "개봉예정") {
    return "bg-amber-500/15 text-amber-300 border-amber-400/30";
  }

  return "bg-slate-700/60 text-slate-300 border-slate-600/60";
}

export function getAgeRatingStyle(rating: AgeRating): string {
  if (rating === "전체") {
    return "bg-emerald-500/20 text-emerald-200 border-emerald-400/40";
  }

  if (rating === "12세") {
    return "bg-sky-500/20 text-sky-200 border-sky-400/40";
  }

  if (rating === "15세") {
    return "bg-amber-500/20 text-amber-200 border-amber-400/40";
  }

  return "bg-rose-500/20 text-rose-200 border-rose-400/40";
}

export function formatStarRating(rating: number): string {
  const filledCount = Math.round(rating);
  const filledStars = "★".repeat(filledCount);
  const emptyStars = "☆".repeat(5 - filledCount);
  return `${filledStars}${emptyStars}`;
}
