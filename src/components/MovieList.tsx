import type { Movie } from "../types";
import MovieCard from "./MovieCard";

type MovieListProps = {
  movies: Movie[];
  onSelectMovie: (id: number) => void;
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
};

export default function MovieList({
  movies,
  onSelectMovie,
  favoriteIds,
  onToggleFavorite,
}: MovieListProps) {
  return (
    <section className="space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">
            Movie List
          </p>
          <h2 className="mt-1 text-2xl font-bold text-white">영화 목록</h2>
        </div>
        <span className="text-sm text-slate-400">{movies.length}편</span>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onSelectMovie={onSelectMovie}
            isFavorite={favoriteIds.includes(movie.id)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </section>
  );
}
