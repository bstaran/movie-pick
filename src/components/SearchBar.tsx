type SearchBarProps = {
  keyword: string;
  onKeywordChange: (keyword: string) => void;
};

export default function SearchBar({
  keyword,
  onKeywordChange,
}: SearchBarProps) {
  return (
    <input
      type="search"
      value={keyword}
      onChange={(e) => onKeywordChange(e.target.value)}
      placeholder="영화 제목 검색"
    />
  );
}
