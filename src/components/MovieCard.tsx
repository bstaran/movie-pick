import type { Movie } from "../types";
import { calculateAverageRating } from "../utils/movie";

type MovieCardProps = {
  movie: Movie;
};

export default function MovieCard({ movie }: MovieCardProps) {
  const averageRating = calculateAverageRating(movie.reviews);

  return (
    <article>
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
