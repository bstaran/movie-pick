import type { Movie } from "../types";
import { calculateAverageRating } from "../utils/movie";

type MovieCardProps = {
  movie: Movie;
  onSelectMovie: (id: number) => void;
};

export default function MovieCard({ movie, onSelectMovie }: MovieCardProps) {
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
      className="cursor-pointer"
    >
      <div>
        <p>{movie.englishTitle}</p>
      </div>

      <div>
        <h3>{movie.title}</h3>
        <p>{movie.genres.join(" | ")}</p>
        <p>
          {movie.reviews.length === 0
            ? "리뷰 없음"
            : `${averageRating.toFixed(1)}`}
        </p>
      </div>
    </article>
  );
}
