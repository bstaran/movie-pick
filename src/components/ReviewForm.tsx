import { useState } from "react";
import type { ReviewInput } from "../types";

type ReviewFormProps = {
  onSubmitReview: (input: ReviewInput) => void;
};

const RATING_OPTIONS = [1, 2, 3, 4, 5];

export default function ReviewForm({ onSubmitReview }: ReviewFormProps) {
  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (author.trim() === "" || comment.trim() === "") {
      setError("닉네임과 리뷰 내용을 입력해주세요.");
      return;
    }

    onSubmitReview({
      author: author.trim(),
      rating,
      comment: comment.trim(),
    });

    setAuthor("");
    setRating(5);
    setComment("");
    setError("");
  };

  return (
    <section className="space-y-4 rounded-3xl border border-slate-800/80 bg-slate-900/60 p-6">
      <h3 className="text-lg font-bold text-white">리뷰 작성</h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="review-author"
            className="mb-2 block text-sm font-medium text-slate-300"
          >
            닉네임
          </label>
          <input
            id="review-author"
            type="text"
            value={author}
            onChange={(event) => {
              setAuthor(event.target.value);
              setError("");
            }}
            placeholder="닉네임을 입력하세요"
            className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="review-rating"
            className="mb-2 block text-sm font-medium text-slate-300"
          >
            별점
          </label>
          <select
            id="review-rating"
            value={rating}
            onChange={(event) => setRating(Number(event.target.value))}
            className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white focus:border-cyan-400 focus:outline-none sm:w-40"
          >
            {RATING_OPTIONS.map((score) => (
              <option key={score} value={score}>
                {score}점
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="review-comment"
            className="mb-2 block text-sm font-medium text-slate-300"
          >
            내용
          </label>
          <textarea
            id="review-comment"
            value={comment}
            onChange={(event) => {
              setComment(event.target.value);
              setError("");
            }}
            rows={4}
            placeholder="리뷰 내용을 입력하세요"
            className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>

        {error !== "" && (
          <p role="alert" className="text-sm text-rose-300">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
        >
          리뷰 등록
        </button>
      </form>
    </section>
  );
}
