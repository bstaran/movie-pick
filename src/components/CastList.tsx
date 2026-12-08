import type { CastMember } from "../types";

type CastListProps = {
  cast: CastMember[];
};

export default function CastList({ cast }: CastListProps) {
  const firstMember = cast[0];
  const secondMember = cast[1];
  const thirdMember = cast[2];
  const fourthMember = cast[3];

  return (
    <section id="cast" className="space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">
            CAST
          </p>
          <h2 className="mt-1 text-2xl font-bold text-white">주요 출연진</h2>
        </div>
        <span className="text-sm text-slate-400">총 {cast.length}명</span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <article
          className={`rounded-2xl border p-5 transition-colors ${
            firstMember.isLead
              ? "border-cyan-500/30 bg-slate-900/90"
              : "border-slate-800 bg-slate-900/50"
          }`}
        >
          <div className="flex items-center justify-between">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold ${
                firstMember.isLead
                  ? "bg-cyan-400/15 text-cyan-200 ring-1 ring-cyan-400/40"
                  : "bg-slate-800 text-slate-200 ring-1 ring-slate-700"
              }`}
            >
              {firstMember.initials}
            </div>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                firstMember.isLead
                  ? "bg-cyan-400/15 text-cyan-300"
                  : "bg-slate-800 text-slate-300"
              }`}
            >
              {firstMember.role}
            </span>
          </div>
          <h3 className="mt-4 text-lg font-bold text-white">
            {firstMember.name}
          </h3>
          <p className="text-sm font-medium text-cyan-300">
            {firstMember.character}
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            {firstMember.bio}
          </p>
        </article>

        <article
          className={`rounded-2xl border p-5 transition-colors ${
            secondMember.isLead
              ? "border-cyan-500/30 bg-slate-900/90"
              : "border-slate-800 bg-slate-900/50"
          }`}
        >
          <div className="flex items-center justify-between">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold ${
                secondMember.isLead
                  ? "bg-cyan-400/15 text-cyan-200 ring-1 ring-cyan-400/40"
                  : "bg-slate-800 text-slate-200 ring-1 ring-slate-700"
              }`}
            >
              {secondMember.initials}
            </div>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                secondMember.isLead
                  ? "bg-cyan-400/15 text-cyan-300"
                  : "bg-slate-800 text-slate-300"
              }`}
            >
              {secondMember.role}
            </span>
          </div>
          <h3 className="mt-4 text-lg font-bold text-white">
            {secondMember.name}
          </h3>
          <p className="text-sm font-medium text-cyan-300">
            {secondMember.character}
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            {secondMember.bio}
          </p>
        </article>

        <article
          className={`rounded-2xl border p-5 transition-colors ${
            thirdMember.isLead
              ? "border-cyan-500/30 bg-slate-900/90"
              : "border-slate-800 bg-slate-900/50"
          }`}
        >
          <div className="flex items-center justify-between">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold ${
                thirdMember.isLead
                  ? "bg-cyan-400/15 text-cyan-200 ring-1 ring-cyan-400/40"
                  : "bg-slate-800 text-slate-200 ring-1 ring-slate-700"
              }`}
            >
              {thirdMember.initials}
            </div>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                thirdMember.isLead
                  ? "bg-cyan-400/15 text-cyan-300"
                  : "bg-slate-800 text-slate-300"
              }`}
            >
              {thirdMember.role}
            </span>
          </div>
          <h3 className="mt-4 text-lg font-bold text-white">
            {thirdMember.name}
          </h3>
          <p className="text-sm font-medium text-cyan-300">
            {thirdMember.character}
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            {thirdMember.bio}
          </p>
        </article>

        <article
          className={`rounded-2xl border p-5 transition-colors ${
            fourthMember.isLead
              ? "border-cyan-500/30 bg-slate-900/90"
              : "border-slate-800 bg-slate-900/50"
          }`}
        >
          <div className="flex items-center justify-between">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold ${
                fourthMember.isLead
                  ? "bg-cyan-400/15 text-cyan-200 ring-1 ring-cyan-400/40"
                  : "bg-slate-800 text-slate-200 ring-1 ring-slate-700"
              }`}
            >
              {fourthMember.initials}
            </div>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                fourthMember.isLead
                  ? "bg-cyan-400/15 text-cyan-300"
                  : "bg-slate-800 text-slate-300"
              }`}
            >
              {fourthMember.role}
            </span>
          </div>
          <h3 className="mt-4 text-lg font-bold text-white">
            {fourthMember.name}
          </h3>
          <p className="text-sm font-medium text-cyan-300">
            {fourthMember.character}
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            {fourthMember.bio}
          </p>
        </article>
      </div>
    </section>
  );
}
