import type { ReactNode } from 'react'
import {
  NAME_INDEX,
  SPECIES,
  groupsForSpecies,
  languageById,
  primaryNameForSpecies,
  regionById,
  sourceById,
  speciesById,
} from '../data/botanical'
import type { Species } from '../data/botanical'
import type { Selection } from '../types'
import { ArrowIcon, BookmarkIcon, LeafIcon, SparkIcon } from './Icons'

type Props = {
  selection: Selection | null
  focusSpeciesId: string
  onSelect: (selection: Selection | null) => void
  onFocusSpecies: (id: string) => void
  saved: string[]
  onToggleSave: (id: string) => void
  onAskSprout: (question: string) => void
}

function Divider() {
  return <div className="my-5 h-px bg-line/80" />
}

function Label({ children }: { children: ReactNode }) {
  return <p className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-muted">{children}</p>
}

function Badge({ children, tone = 'sage' }: { children: ReactNode; tone?: 'sage' | 'gold' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9.5px] uppercase tracking-[0.1em] ${
        tone === 'gold' ? 'border-gold/40 bg-gold-soft/35 text-clay' : 'border-sage-deep/50 bg-sage/35 text-forest-soft'
      }`}
    >
      {children}
    </span>
  )
}

function SourceList({ ids }: { ids: string[] }) {
  return (
    <ul className="space-y-2.5">
      {ids.map((id) => {
        const source = sourceById.get(id)
        if (!source) return null
        return (
          <li key={id} className="rounded-xl border border-line/80 bg-ivory/60 px-3 py-2.5">
            <div className="flex items-start justify-between gap-2">
              <p className="text-[12px] font-medium leading-snug text-forest-soft">{source.label}</p>
              <span className="mt-0.5 shrink-0 rounded bg-gold-soft/50 px-1.5 py-0.5 text-[8.5px] uppercase tracking-[0.08em] text-clay">
                Demo
              </span>
            </div>
            <p className="mt-1.5 text-[10.5px] leading-relaxed text-muted">{source.note}</p>
          </li>
        )
      })}
    </ul>
  )
}

function NameRows({
  species,
  onSelect,
}: {
  species: Species
  onSelect: (selection: Selection | null) => void
}) {
  const rows = species.names.map((name) => {
    const group = NAME_INDEX.get(`name:${name.language}:${name.name}`)
    return { name, group }
  })
  return (
    <ul className="space-y-1">
      {rows.map(({ name, group }) => (
        <li key={`${name.language}-${name.name}`}>
          <button
            type="button"
            onClick={() => group && onSelect({ type: 'name', id: group.nodeId })}
            className="group flex w-full items-baseline justify-between gap-3 rounded-lg px-2 py-2 text-left transition hover:bg-sage/25"
          >
            <span className="min-w-0">
              <span className="block truncate text-[14px] leading-tight text-forest">{name.name}</span>
              {name.roman && <span className="block text-[10.5px] italic text-muted">{name.roman}</span>}
            </span>
            <span className="shrink-0 text-right">
              <span className="block text-[10.5px] text-forest-soft">{languageById.get(name.language)?.label}</span>
              <span className="block text-[9.5px] text-muted">
                {name.region ? regionById.get(name.region)?.label : name.type === 'trade' ? 'trade label' : 'region not recorded'}
              </span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}

function SpeciesView({
  species,
  focusSpeciesId,
  onSelect,
  onFocusSpecies,
  saved,
  onToggleSave,
  onAskSprout,
}: {
  species: Species
  focusSpeciesId: string
  onSelect: (selection: Selection | null) => void
  onFocusSpecies: (id: string) => void
  saved: string[]
  onToggleSave: (id: string) => void
  onAskSprout: (question: string) => void
}) {
  const english = primaryNameForSpecies(species.id)
  const shared = groupsForSpecies(species.id).filter((group) => group.records.length > 1)
  const isSaved = saved.includes(species.id)
  const isFocused = focusSpeciesId === species.id

  return (
    <div>
      <Label>Botanical identity</Label>
      <h2 className="mt-2 font-display text-[27px] italic leading-tight text-forest">{species.scientificName}</h2>
      <p className="mt-1 text-[12px] text-muted">{species.author}</p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <Badge tone="gold">Illustrative · unverified</Badge>
        <Badge>{species.family}</Badge>
      </div>

      <p className="mt-4 text-[13px] leading-relaxed text-forest-soft/90">{species.summary}</p>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-line/80 bg-cream/40 px-3 py-2">
          <p className="text-[9px] uppercase tracking-[0.12em] text-muted">Common name</p>
          <p className="mt-0.5 truncate text-[12.5px] text-forest">{english?.name ?? '—'}</p>
        </div>
        <div className="rounded-xl border border-line/80 bg-cream/40 px-3 py-2">
          <p className="text-[9px] uppercase tracking-[0.12em] text-muted">Names in graph</p>
          <p className="mt-0.5 text-[12.5px] text-forest">{species.names.length} entries</p>
        </div>
      </div>

      {species.synonyms.length > 0 && (
        <p className="mt-3 text-[11.5px] leading-relaxed text-muted">
          <span className="uppercase tracking-[0.1em] text-[9px]">Synonym</span> · {species.synonyms.join(' · ')}
        </p>
      )}

      <Divider />

      <div className="flex items-center justify-between">
        <Label>Names · language · region</Label>
        <span className="text-[9.5px] text-muted">tap to inspect</span>
      </div>
      <div className="mt-2 -mx-2">
        <NameRows species={species} onSelect={onSelect} />
      </div>

      {shared.length > 0 && (
        <>
          <Divider />
          <div className="rounded-xl border border-gold/40 bg-gold-soft/25 px-3.5 py-3">
            <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-clay">
              <LeafIcon className="h-3.5 w-3.5" /> Shared name · do not merge
            </p>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-forest-soft/90">
              “{shared[0].display}” is also attached to{' '}
              {shared[0].records
                .filter((record) => record.species.id !== species.id)
                .map((record) => record.species.scientificName)
                .join(', ')}
              . The prototype keeps both identities separate because the name alone is ambiguous.
            </p>
            <button
              type="button"
              onClick={() => onSelect({ type: 'name', id: shared[0].nodeId })}
              className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-green hover:underline"
            >
              Open the shared name <ArrowIcon className="h-3 w-3" />
            </button>
          </div>
        </>
      )}

      <Divider />

      <div className="flex items-center justify-between">
        <Label>Evidence & sources</Label>
        <span className="text-[9.5px] text-muted">illustrative only</span>
      </div>
      <div className="mt-2">
        <SourceList ids={species.sources} />
      </div>

      <Divider />

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => onToggleSave(species.id)} className="btn-ghost !py-2">
          <BookmarkIcon className="h-3.5 w-3.5" filled={isSaved} />
          {isSaved ? 'Saved' : 'Save to herbarium'}
        </button>
        <button
          type="button"
          onClick={() => onFocusSpecies(species.id)}
          disabled={isFocused}
          className={`btn-ghost !py-2 ${isFocused ? 'cursor-default opacity-55' : ''}`}
        >
          <LeafIcon className="h-3.5 w-3.5" />
          {isFocused ? 'In focus' : 'Focus graph'}
        </button>
        <button type="button" onClick={() => onAskSprout(`Tell me about ${english?.name ?? species.scientificName}`)} className="btn-primary !py-2">
          <SparkIcon className="h-3.5 w-3.5" />
          Ask Sprout
        </button>
      </div>

      <p className="mt-4 text-[10px] leading-relaxed text-muted/90">
        This identity record is demonstration data. It is not a verified botanical determination or a citable source.
      </p>
    </div>
  )
}

function NameView({ nodeId, onSelect, onAskSprout }: { nodeId: string; onSelect: (selection: Selection | null) => void; onAskSprout: (question: string) => void }) {
  const group = NAME_INDEX.get(nodeId)
  if (!group) {
    return <p className="text-[13px] text-muted">This name node is not in the current dataset.</p>
  }
  const language = languageById.get(group.language)
  const regions = new Set(
    group.records.map((record) => record.record.region).filter((region): region is string => Boolean(region)),
  )
  const uniqueSpecies = group.records.map((record) => record.species)
  const ambiguous = uniqueSpecies.length > 1

  return (
    <div>
      <Label>Name record</Label>
      <h2 className="mt-2 font-display text-[38px] leading-tight text-forest">{group.display}</h2>
      {group.roman && <p className="mt-1 font-display text-[15px] italic text-muted">{group.roman}</p>}

      <div className="mt-3 flex flex-wrap gap-1.5">
        <Badge>{language?.label}</Badge>
        <Badge>{language?.script} script</Badge>
        <Badge tone="gold">Illustrative mapping</Badge>
      </div>

      {ambiguous && (
        <div className="mt-4 rounded-xl border border-gold/45 bg-gold-soft/30 px-3.5 py-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-clay">Ambiguous name</p>
          <p className="mt-1.5 text-[12px] leading-relaxed text-forest-soft/90">
            The same name is recorded for {uniqueSpecies.length} different botanical identities. This panel does not
            choose between them: context, tradition or a confirmed determination would be required.
          </p>
        </div>
      )}

      <Divider />

      <Label>{ambiguous ? 'Candidate identities' : 'Resolves to'}</Label>
      <div className="mt-2 space-y-2">
        {uniqueSpecies.map((species) => {
          const record = group.records.find((entry) => entry.species.id === species.id)?.record
          return (
            <button
              key={species.id}
              type="button"
              onClick={() => onSelect({ type: 'species', id: species.id })}
              className="group w-full rounded-xl border border-line/90 bg-ivory/50 px-3.5 py-3 text-left transition hover:border-sage-deep hover:bg-paper"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-display text-[17px] italic leading-tight text-forest">{species.scientificName}</p>
                  <p className="mt-0.5 text-[10.5px] text-muted">
                    {species.family} · {species.familyCommon}
                  </p>
                </div>
                <ArrowIcon className="mt-1 h-3.5 w-3.5 shrink-0 text-sage-deep transition group-hover:text-green" />
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <span className="rounded bg-cream px-1.5 py-0.5 text-[9.5px] uppercase tracking-[0.06em] text-forest-soft">
                  {record?.type ?? 'name'}
                </span>
                {record?.region && (
                  <span className="rounded bg-sage/30 px-1.5 py-0.5 text-[9.5px] text-forest-soft">
                    {regionById.get(record.region)?.label}
                  </span>
                )}
              </div>
            </button>
          )
        })}
      </div>

      <Divider />

      <Label>Language & region context</Label>
      <p className="mt-2 text-[12px] leading-relaxed text-muted">
        Written in {language?.label} ({language?.script}).
        {regions.size > 0
          ? ` Recorded in this demo for: ${[...regions].map((region) => regionById.get(region)?.label).join(', ')}.`
          : ' No region is recorded for this name in the demo dataset.'}
      </p>

      {ambiguous && (
        <div className="mt-4">
          <Label>Flagged by</Label>
          <div className="mt-2">
            <SourceList ids={['ambiguity']} />
          </div>
        </div>
      )}

      <Divider />
      <button
        type="button"
        onClick={() => onAskSprout(`What does “${group.display}” mean here?`)}
        className="btn-primary !py-2"
      >
        <SparkIcon className="h-3.5 w-3.5" />
        Ask Sprout about this name
      </button>
      <p className="mt-4 text-[10px] leading-relaxed text-muted/90">
        Illustrative demo mapping, not a verified linguistic or regional record.
      </p>
    </div>
  )
}

function LanguageView({ id, onSelect }: { id: string; onSelect: (selection: Selection | null) => void }) {
  const language = languageById.get(id)
  const records = [...NAME_INDEX.values()].filter((group) => group.language === id)
  return (
    <div>
      <Label>Language node</Label>
      <h2 className="mt-2 font-display text-[28px] leading-tight text-forest">{language?.label}</h2>
      <p className="mt-1 text-[11.5px] text-muted">
        {language?.script} script · {records.length} name strings in this demo
      </p>
      <p className="mt-4 text-[12.5px] leading-relaxed text-forest-soft/90">
        A language node ties name strings together. It says nothing by itself about which species is meant — follow a
        connected name to see where it resolves.
      </p>
      <Divider />
      <Label>Name strings</Label>
      <ul className="mt-2 space-y-1">
        {records.map((group) => (
          <li key={group.nodeId}>
            <button
              type="button"
              onClick={() => onSelect({ type: 'name', id: group.nodeId })}
              className="flex w-full items-baseline justify-between gap-2 rounded-lg px-2 py-1.5 text-left transition hover:bg-sage/25"
            >
              <span className="text-[13.5px] text-forest">{group.display}</span>
              <span className="text-[10px] text-muted">
                {group.records.length} {group.records.length === 1 ? 'species' : 'species'}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[10px] leading-relaxed text-muted/90">Illustrative language mapping.</p>
    </div>
  )
}

function RegionView({ id, onSelect }: { id: string; onSelect: (selection: Selection | null) => void }) {
  const region = regionById.get(id)
  const groups = [...NAME_INDEX.values()].filter((group) =>
    group.records.some((record) => record.record.region === id),
  )
  return (
    <div>
      <Label>Region node</Label>
      <h2 className="mt-2 font-display text-[26px] leading-tight text-forest">{region?.label}</h2>
      <p className="mt-4 text-[12.5px] leading-relaxed text-forest-soft/90">
        Region nodes loosely group the name records that this prototype associates with a linguistic region. The
        association is illustrative and has not been verified.
      </p>
      <Divider />
      <Label>Names recorded here</Label>
      <ul className="mt-2 space-y-1">
        {groups.map((group) => (
          <li key={group.nodeId}>
            <button
              type="button"
              onClick={() => onSelect({ type: 'name', id: group.nodeId })}
              className="flex w-full items-baseline justify-between gap-2 rounded-lg px-2 py-1.5 text-left transition hover:bg-sage/25"
            >
              <span className="text-[13.5px] text-forest">{group.display}</span>
              <span className="text-[10px] text-muted">{group.records[0].species.scientificName.split(' ')[0]}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function SourceView({ id, onSelect }: { id: string; onSelect: (selection: Selection | null) => void }) {
  const source = sourceById.get(id)
  const linkedSpecies = SPECIES.filter((species) => species.sources.includes(id))
  return (
    <div>
      <Label>Demo provenance category</Label>
      <h2 className="mt-2 font-display text-[23px] leading-tight text-forest">{source?.label}</h2>
      <div className="mt-3">
        <Badge tone="gold">Not a citation</Badge>
      </div>
      <p className="mt-4 text-[12.5px] leading-relaxed text-forest-soft/90">{source?.note}</p>
      <Divider />
      <Label>Linked in this demo</Label>
      {linkedSpecies.length > 0 ? (
        <ul className="mt-2 space-y-1">
          {linkedSpecies.map((species) => (
            <li key={species.id}>
              <button
                type="button"
                onClick={() => onSelect({ type: 'species', id: species.id })}
                className="flex w-full items-baseline justify-between gap-2 rounded-lg px-2 py-1.5 text-left transition hover:bg-sage/25"
              >
                <span className="font-display text-[14px] italic text-forest">{species.scientificName}</span>
                <span className="text-[10px] text-muted">{species.family}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-[12px] text-muted">
          This demo record is attached to the ambiguity example rather than a species.
        </p>
      )}
      <div className="mt-4 rounded-xl border border-gold/35 bg-gold-soft/20 px-3.5 py-3">
        <p className="text-[11px] leading-relaxed text-forest-soft/90">
          Nothing in this prototype represents a publication, database, licence or verified source record. A
          production build would attach real, licensed records with stable identifiers.
        </p>
      </div>
    </div>
  )
}

export default function EvidencePanel({
  selection,
  focusSpeciesId,
  onSelect,
  onFocusSpecies,
  saved,
  onToggleSave,
  onAskSprout,
}: Props) {
  let content: ReactNode
  if (!selection) {
    content = (
      <div className="flex h-full flex-col items-center justify-center py-10 text-center">
        <img
          src="/assets/sprout.webp"
          alt="Sprout"
          className="h-20 w-20 rounded-full object-cover ring-1 ring-sage-deep/50"
        />
        <p className="mt-4 font-display text-[20px] text-forest">Nothing selected</p>
        <p className="mt-2 max-w-[240px] text-[12px] leading-relaxed text-muted">
          Click any node in the graph — a species, a name, a language, a region or a demo source — to open its
          evidence here.
        </p>
        <button type="button" onClick={() => onSelect({ type: 'species', id: focusSpeciesId })} className="btn-ghost mt-4 !py-2">
          Show the focused plant
        </button>
      </div>
    )
  } else if (selection.type === 'species') {
    const species = speciesById(selection.id)
    content = species ? (
      <SpeciesView
        species={species}
        focusSpeciesId={focusSpeciesId}
        onSelect={onSelect}
        onFocusSpecies={onFocusSpecies}
        saved={saved}
        onToggleSave={onToggleSave}
        onAskSprout={onAskSprout}
      />
    ) : (
      <p className="text-[13px] text-muted">Species not found.</p>
    )
  } else if (selection.type === 'name') {
    content = <NameView nodeId={selection.id} onSelect={onSelect} onAskSprout={onAskSprout} />
  } else if (selection.type === 'language') {
    content = <LanguageView id={selection.id} onSelect={onSelect} />
  } else if (selection.type === 'region') {
    content = <RegionView id={selection.id} onSelect={onSelect} />
  } else {
    content = <SourceView id={selection.id} onSelect={onSelect} />
  }

  return (
    <aside className="card flex h-full min-h-0 flex-col overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-line/80 px-5 py-4">
        <div>
          <p className="eyebrow">Evidence & identity</p>
          <h3 className="mt-1 font-display text-[18px] text-forest">Selected record</h3>
        </div>
        <span className="rounded-full border border-gold/40 bg-gold-soft/30 px-2.5 py-1 text-[9px] uppercase tracking-[0.1em] text-clay">
          Demo data
        </span>
      </div>
      <div className="scroll-soft min-h-0 flex-1 overflow-y-auto px-5 py-5">{content}</div>
    </aside>
  )
}
