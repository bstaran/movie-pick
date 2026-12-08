type SynopsisProps = {
  tagline: string;
  synopsis: string;
  highlights: string[];
};

export default function Synopsis({
  tagline,
  synopsis,
  highlights,
}: SynopsisProps) {
  return (
    <section
      id="synopsis"
      className="rounded-3xl border border-slate-800/80 bg-slate-900/50 p-6 sm:p-8"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">
            SYNOPSIS
          </p>
          <h2 className="mt-1 text-2xl font-bold text-white">줄거리</h2>
        </div>
        <p className="text-sm font-medium text-slate-400">{tagline}</p>
      </div>

      <p className="mt-5 text-base leading-8 text-slate-200 sm:text-lg">
        {synopsis}
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
          <p className="text-xs font-semibold text-cyan-300">관람 포인트 01</p>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            {highlights[0]}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
          <p className="text-xs font-semibold text-cyan-300">관람 포인트 02</p>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            {highlights[1]}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
          <p className="text-xs font-semibold text-cyan-300">관람 포인트 03</p>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            {highlights[2]}
          </p>
        </div>
      </div>
    </section>
  );
}
