import type { CastMember } from "../types";

type CastListProps = {
  cast: CastMember[];
};

export default function CastList({ cast }: CastListProps) {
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

      {cast.length === 0 ? (
        <p className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 text-sm text-slate-400">
          출연진 정보가 없습니다.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cast.map((member) => (
            <article
              key={member.id}
              className={`rounded-2xl border p-5 transition-colors ${
                member.isLead
                  ? "border-cyan-500/30 bg-slate-900/90"
                  : "border-slate-800 bg-slate-900/50"
              }`}
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold ${
                    member.isLead
                      ? "bg-cyan-400/15 text-cyan-200 ring-1 ring-cyan-400/40"
                      : "bg-slate-800 text-slate-200 ring-1 ring-slate-700"
                  }`}
                >
                  {member.initials}
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    member.isLead
                      ? "bg-cyan-400/15 text-cyan-300"
                      : "bg-slate-800 text-slate-300"
                  }`}
                >
                  {member.role}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">{member.name}</h3>
              <p className="text-sm font-medium text-cyan-300">{member.character}</p>
              <p className="mt-3 text-sm leading-6 text-slate-400">{member.bio}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
