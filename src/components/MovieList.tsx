import type { Movie } from "../types";
import MovieCard from "./MovieCard";

type MovieListProps = {
  movies: Movie[];
  onSelectMovie: (id: number) => void;
};

export default function MovieList({ movies, onSelectMovie }: MovieListProps) {
  return (
    <section>
      <h2>영화 목록</h2>

      <div>
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onSelectMovie={onSelectMovie}
          />
        ))}
      </div>
    </section>
  );
}
