export type Genre = "SF" | "드라마" | "스릴러" | "판타지" | "액션" | "로맨스";

export type AgeRating = "전체" | "12세" | "15세" | "청불";

export type ShowStatus = "상영중" | "개봉예정" | "상영종료";

export type CastMember = {
  id: number;
  name: string;
  character: string;
  role: string;
  isLead: boolean;
  bio: string;
  initials: string;
};

export type Review = {
  id: number;
  author: string;
  rating: number;
  date: string;
  comment: string;
  isVerified: boolean;
};

export type Movie = {
  id: number;
  title: string;
  englishTitle: string;
  tagline: string;
  posterUrl: string;
  releaseYear: number;
  runtimeMinutes: number;
  director: string;
  genres: Genre[];
  ageRating: AgeRating;
  status: ShowStatus;
  rating: number;
  synopsis: string;
  highlights: string[];
  cast: CastMember[];
  reviews: Review[];
};
