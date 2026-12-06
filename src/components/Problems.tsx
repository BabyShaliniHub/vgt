const problems = [
  {
    number: '01',
    title: 'One plant, many names',
    body:
      'A single botanical species may be called by different names in different languages, regions and traditions. Each of those strings is a doorway to the same identity.',
    diagram: {
      names: ['Neem', 'नीम', 'வேம்பு', 'ಬೇವು'],
      species: 'Azadirachta indica',
      caption: 'Many name nodes, one species node',
    },
  },
  {
    number: '02',
    title: 'One name, many plants',
    body:
      'The same traditional name may point to different botanical species depending on context. A graph should show the candidates side by side — not collapse them into one.',
    diagram: {
      names: ['ब्राह्मी'],
      species: 'Bacopa monnieri · Centella asiatica',
      caption: 'One shared name node, two species nodes',
    },
  },
]

export default function Problems() {
  return (
    <section id="about" className="relative scroll-mt-24">
      <div className="mx-auto max-w-[1240px] px-5 pb-4 pt-2 sm:px-8 sm:pb-8">
        <div className="overflow-hidden rounded-[2rem] border border-line bg-paper/55">
          <div className="flex flex-col gap-4 border-b border-line/80 px-7 py-7 sm:flex-row sm:items-end sm:justify-between sm:px-10">
            <div>
              <p className="eyebrow">Why a graph</p>
              <h2 className="mt-2 font-display text-[26px] leading-tight text-forest sm:text-[32px]">
                Naming is not the same as identity
              </h2>
            </div>
            <p className="max-w-sm text-[13.5px] leading-relaxed text-muted">
              Botanical knowledge is layered: a name sits inside a language, a region and a tradition. VerdantGraph
              keeps those layers visible instead of flattening them into a list.
            </p>
          </div>

          <div className="grid divide-y divide-line/80 md:grid-cols-2 md:divide-x md:divide-y-0">
            {problems.map((problem) => (
              <article key={problem.number} className="px-7 py-8 sm:px-10">
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-[34px] leading-none text-sage-deep">{problem.number}</span>
                  <h3 className="font-display text-[22px] leading-tight text-forest">{problem.title}</h3>
                </div>
                <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-muted">{problem.body}</p>

                <div className="mt-6 rounded-2xl border border-line/80 bg-ivory/60 p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {problem.diagram.names.map((name) => (
                      <span
                        key={name}
                        className="rounded-lg border border-sage-deep/50 bg-paper px-2.5 py-1.5 text-[11.5px] leading-none text-forest-soft"
                      >
                        {name}
                      </span>
                    ))}
                    <span aria-hidden="true" className="px-1 text-gold">
                      →
                    </span>
                    <span className="rounded-lg bg-forest px-3 py-1.5 text-[11px] italic leading-none text-paper">
                      {problem.diagram.species}
                    </span>
                  </div>
                  <p className="mt-3 text-[10.5px] uppercase tracking-[0.14em] text-muted/80">{problem.diagram.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
