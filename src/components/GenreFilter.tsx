import type { Genre } from "../types";

type GenreFilterProps = {
  genre: Genre | "전체";
  onGenreChange: (genre: Genre | "전체") => void;
};

const GENRES: (Genre | "전체")[] = [
  "전체",
  "SF",
  "드라마",
  "스릴러",
  "판타지",
  "액션",
  "로맨스",
];

export default function GenreFilter({
  genre,
  onGenreChange,
}: GenreFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {GENRES.map((genreOption) => (
        <button
          key={genreOption}
          type="button"
          aria-pressed={genre === genreOption}
          onClick={() => onGenreChange(genreOption)}
          className={
            genre === genreOption
              ? "rounded-full border border-cyan-400/30 bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors"
              : "rounded-full border border-slate-700 bg-slate-800/60 px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800 hover:text-white"
          }
        >
          {genreOption}
        </button>
      ))}
    </div>
  );
}
