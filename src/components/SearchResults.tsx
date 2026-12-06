import { EXAMPLE_SEARCHES } from '../data/examples'
import { MATCH_KIND_LABEL, languageById, primaryNameForSpecies } from '../data/botanical'
import type { AmbiguousHit, SearchHit, Species, SpeciesHit } from '../data/botanical'
import { ArrowIcon, LeafIcon, SparkIcon } from './Icons'

type Props = {
  query: string
  hits: SearchHit[]
  onOpenSpecies: (id: string) => void
  onOpenName: (nodeId: string) => void
  onAskSprout: (question: string) => void
  onSearch: (query: string) => void
}

function VerificationBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold-soft/40 px-2.5 py-1 text-[10px] uppercase tracking-[0.1em] text-clay">
      Illustrative · unverified
    </span>
  )
}

function MatchStrength({ score }: { score: number }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-cream">
        <div className="h-full rounded-full bg-green/80" style={{ width: `${Math.max(12, score)}%` }} />
      </div>
      <span className="text-[12px] font-medium text-forest">{score}</span>
    </div>
  )
}

function AmbiguousCard({ hit, onOpenSpecies }: { hit: AmbiguousHit; onOpenSpecies: (id: string) => void }) {
  const language = languageById.get(hit.language)
  return (
    <article className="overflow-hidden rounded-[1.5rem] border border-gold/45 bg-paper/85 shadow-[0_18px_40px_-32px_rgba(23,53,42,0.4)]">
      <div className="border-b border-gold/25 bg-gold-soft/30 px-5 py-5 sm:px-7">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-clay/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-clay">
            Ambiguous name
          </span>
          <span className="text-[11px] text-muted">One name · multiple botanical identities</span>
        </div>
        <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h3 className="font-display text-[34px] leading-none text-forest sm:text-[40px]">{hit.display}</h3>
          {hit.roman && <span className="font-display text-[16px] italic text-muted">{hit.roman}</span>}
          <span className="text-[11.5px] uppercase tracking-[0.12em] text-muted">{language?.label}</span>
        </div>
        <p className="mt-3 max-w-2xl text-[13.5px] leading-relaxed text-forest-soft/90">
          This name may mean different things in different contexts. The prototype keeps each candidate as a
          separate identity — nothing is merged automatically, and nothing here is a verified usage claim.
        </p>
      </div>

      <div className="grid gap-3 p-5 sm:grid-cols-2 sm:p-6">
        {hit.candidates.map((species) => (
          <button
            key={species.id}
            type="button"
            onClick={() => onOpenSpecies(species.id)}
            className="group rounded-2xl border border-line/90 bg-white/45 p-4 text-left transition hover:border-sage-deep hover:bg-paper"
          >
            <p className="text-[10px] uppercase tracking-[0.14em] text-gold">{species.family}</p>
            <p className="mt-1.5 font-display text-[19px] italic leading-tight text-forest">{species.scientificName}</p>
            <p className="mt-0.5 text-[11.5px] text-muted">
              {species.author} · {species.familyCommon}
            </p>
            <p className="mt-2 flex flex-wrap gap-1.5">
              {[...new Map(species.names.map((name) => [name.name, name.name])).values()]
                .slice(0, 3)
                .map((name) => (
                  <span key={name} className="rounded bg-sage/35 px-1.5 py-0.5 text-[10.5px] text-forest-soft">
                    {name}
                  </span>
                ))}
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-[11.5px] text-green opacity-80 transition group-hover:opacity-100">
              Open in graph <ArrowIcon className="h-3 w-3" />
            </span>
          </button>
        ))}
      </div>
      <div className="border-t border-gold/20 px-5 py-3 sm:px-7">
        <p className="text-[10.5px] leading-relaxed text-muted">
          Illustrative ambiguity case · the name alone does not identify a species · do not treat one use of the
          name as equivalent to another.
        </p>
      </div>
    </article>
  )
}

function alsoKnownAs(species: Species, matched: string[]) {
  const names = species.names.filter((name) => !matched.includes(name.name))
  const unique = new Map<string, string>()
  for (const name of names) {
    const label = languageById.get(name.language)?.label ?? name.language
    unique.set(`${name.name}-${label}`, `${name.name} · ${label}`)
  }
  return [...unique.entries()].slice(0, 5)
}

function SpeciesCard({ hit, onOpenSpecies }: { hit: SpeciesHit; onOpenSpecies: (id: string) => void }) {
  const species = hit.species
  const english = primaryNameForSpecies(species.id)
  const matchedTexts = hit.matches.map((match) => match.text)
  const others = alsoKnownAs(species, matchedTexts)
  return (
    <article className="rounded-[1.5rem] border border-line bg-paper/80 p-5 shadow-[0_16px_40px_-36px_rgba(23,53,42,0.45)] transition hover:border-sage-deep/70 hover:bg-paper sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-5">
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-[0.16em] text-gold">
            {species.family} · {species.familyCommon}
          </p>
          <h3 className="mt-1.5 font-display text-[24px] italic leading-tight text-forest sm:text-[27px]">
            {species.scientificName}
          </h3>
          <p className="mt-0.5 text-[12px] text-muted">
            {species.author}
            {english && english.language === 'english' ? ` · commonly “${english.name}”` : ''}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[9.5px] uppercase tracking-[0.14em] text-muted">Match strength · demo heuristic</p>
          <div className="mt-1.5">
            <MatchStrength score={hit.score} />
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {hit.matches.slice(0, 4).map((match) => (
          <span
            key={`${match.text}-${match.language ?? 'none'}`}
            className="inline-flex items-center gap-2 rounded-full border border-sage-deep/40 bg-sage/25 px-3 py-1.5 text-[11.5px] text-forest-soft"
          >
            <span className="font-medium">{match.text}</span>
            <span className="text-[10px] uppercase tracking-[0.08em] text-muted">{MATCH_KIND_LABEL[match.kind]}</span>
          </span>
        ))}
        <VerificationBadge />
      </div>

      {others.length > 0 && (
        <p className="mt-3 text-[12px] leading-relaxed text-muted">
          <span className="uppercase tracking-[0.12em] text-[9.5px]">Also recorded as</span>{' '}
          {others.map(([, label]) => label).join(' · ')}
        </p>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-md text-[11.5px] leading-relaxed text-muted/90">
          Open this identity to inspect every name, language, region and demo evidence node connected to it.
        </p>
        <button type="button" onClick={() => onOpenSpecies(species.id)} className="btn-primary !py-2.5">
          Open in graph
          <ArrowIcon className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  )
}

export default function SearchResults({ query, hits, onOpenSpecies, onOpenName, onAskSprout, onSearch }: Props) {
  if (!query) return null
  const ambiguous = hits.filter((hit): hit is AmbiguousHit => hit.kind === 'ambiguous')
  const speciesHits = hits.filter((hit): hit is SpeciesHit => hit.kind === 'species')

  return (
    <section id="results" className="scroll-mt-24">
      <div className="mx-auto max-w-[1240px] px-5 pb-10 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-line pt-8">
          <div>
            <p className="eyebrow">Atlas results</p>
            <h2 className="mt-2 font-display text-[26px] leading-tight text-forest sm:text-[30px]">
              Matches for <span className="italic">“{query}”</span>
            </h2>
          </div>
          <p className="max-w-xs text-[11.5px] leading-relaxed text-muted">
            Match strength is a simple demo heuristic, not a probability. Every record is illustrative and
            unverified.
          </p>
        </div>

        {hits.length === 0 ? (
          <div className="mt-6 rounded-[1.5rem] border border-dashed border-sage-deep/60 bg-paper/60 px-6 py-10 text-center sm:px-10">
            <img
              src="/assets/sprout.webp"
              alt=""
              className="mx-auto h-16 w-16 rounded-full object-cover ring-1 ring-sage-deep/50"
            />
            <h3 className="mt-4 font-display text-[23px] text-forest">No botanical match in this demo dataset</h3>
            <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-relaxed text-muted">
              This prototype only holds seven species and their name records. Try a known example, a scientific
              name, or a regional spelling — or ask Sprout to explain what is (and is not) covered.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {EXAMPLE_SEARCHES.slice(0, 5).map((example) => (
                <button key={example.label} type="button" onClick={() => onSearch(example.label)} className="chip">
                  {example.label}
                </button>
              ))}
            </div>
            <button type="button" onClick={() => onAskSprout(`Why did “${query}” return no results?`)} className="btn-primary mt-6">
              <SparkIcon className="h-4 w-4" />
              Ask Sprout instead
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {ambiguous.map((hit) => (
              <AmbiguousCard key={hit.nameNodeId} hit={hit} onOpenSpecies={onOpenSpecies} />
            ))}
            {speciesHits.map((hit) => (
              <SpeciesCard key={hit.species.id} hit={hit} onOpenSpecies={onOpenSpecies} />
            ))}
            {ambiguous.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-cream/50 px-5 py-4">
                <p className="text-[12.5px] text-forest-soft/90">
                  <LeafIcon className="mr-1.5 inline h-4 w-4 text-green" />
                  {ambiguous.length > 0
                    ? 'This result demonstrates the “one name, many plants” problem.'
                    : 'Open a name to see which species it resolves to.'}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenName(ambiguous[0].nameNodeId)}
                  className="btn-ghost !py-2"
                >
                  Inspect the name node
                  <ArrowIcon className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
