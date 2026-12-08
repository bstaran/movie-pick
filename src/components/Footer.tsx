export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-800/80 bg-slate-950/90">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
        <p className="font-semibold tracking-wider text-slate-300">
          MOVIE PICK | 정적 영화 소개 페이지
        </p>
        <p>React, TypeScript, Tailwind CSS로 제작한 1차 미션 프로젝트</p>
      </div>
    </footer>
  );
}
