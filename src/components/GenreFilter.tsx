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
    <div>
      {GENRES.map((genreOption) => (
        <button
          key={genreOption}
          type="button"
          onClick={() => onGenreChange(genreOption)}
          className={
            genre === genreOption
              ? "bg-cyan-400 text-slate-950"
              : "bg-slate-800 text-slate-200"
          }
        >
          {genreOption}
        </button>
      ))}
    </div>
  );
}
