type SearchBarProps = {
  keyword: string;
  onKeywordChange: (keyword: string) => void;
};

export default function SearchBar({
  keyword,
  onKeywordChange,
}: SearchBarProps) {
  return (
    <div className="relative w-full">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-500"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        type="search"
        aria-label="영화 제목 검색"
        value={keyword}
        onChange={(e) => onKeywordChange(e.target.value)}
        placeholder="영화 제목 검색"
        className="w-full rounded-xl border border-slate-700 bg-slate-950/80 py-3 pr-4 pl-11 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
      />
    </div>
  );
}
