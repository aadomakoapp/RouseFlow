import { mission } from "@content/site";

/** Brand/mission block — short emotional statement about the morning ritual. */
export default function MissionBlock() {
  return (
    <section className="section">
      <div className="container-narrow">
        <div className="relative overflow-hidden rounded-3xl bg-sage-500 px-7 py-14 text-center text-white shadow-soft sm:px-12">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
          <div className="absolute -bottom-12 -left-8 h-44 w-44 rounded-full bg-white/[0.07] blur-2xl" aria-hidden="true" />
          <span className="block font-serif text-5xl leading-none text-white/40" aria-hidden="true">&ldquo;</span>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
            {mission.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-3xl font-medium leading-snug text-white sm:text-4xl">
            {mission.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/90 text-pretty">
            {mission.body}
          </p>
          <p className="mt-6 font-serif italic text-white/85">{mission.signature}</p>
        </div>
      </div>
    </section>
  );
}
