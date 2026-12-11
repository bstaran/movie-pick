import type { ShowStatus } from "../types";
import { getStatusBadgeStyle } from "../utils/movie";

type HeaderProps = {
  movieTitle: string;
  status: ShowStatus;
  favoriteCount: number;
  isFavoritesActive: boolean;
  onFavoritesClick: () => void;
};

export default function Header({
  movieTitle,
  status,
  favoriteCount,
  isFavoritesActive,
  onFavoritesClick,
}: HeaderProps) {
  const statusStyle = getStatusBadgeStyle(status);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#info" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/15 text-lg font-bold text-cyan-300 ring-1 ring-cyan-400/30">
            M
          </span>
          <div>
            <p className="text-sm font-bold tracking-widest text-white">MOVIE PICK</p>
            <p className="text-xs text-slate-400">오늘의 추천 영화</p>
          </div>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
          <a href="#info" className="transition-colors hover:text-cyan-300">
            기본 정보
          </a>
          <a href="#synopsis" className="transition-colors hover:text-cyan-300">
            줄거리
          </a>
          <a href="#cast" className="transition-colors hover:text-cyan-300">
            출연진
          </a>
          <a href="#reviews" className="transition-colors hover:text-cyan-300">
            관람객 리뷰
          </a>
          <a href="#recommended" className="transition-colors hover:text-cyan-300">
            추천 영화
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <span className="hidden text-xs font-medium text-slate-400 sm:inline">
            {movieTitle}
          </span>
          <span
            className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusStyle}`}
          >
            {status}
          </span>
          <button
            type="button"
            aria-pressed={isFavoritesActive}
            onClick={onFavoritesClick}
            className={`rounded-full border px-3 py-1 text-xs font-semibold ${
              isFavoritesActive
                ? "border-cyan-400/30 bg-cyan-400 text-slate-950"
                : "border-slate-600 bg-slate-800 text-slate-200"
            }`}
          >
            찜 ({favoriteCount})
          </button>
        </div>
      </div>
    </header>
  );
}
