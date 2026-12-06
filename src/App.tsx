import { useEffect, useMemo, useRef, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Problems from './components/Problems'
import SearchResults from './components/SearchResults'
import GraphPanel from './components/GraphPanel'
import EvidencePanel from './components/EvidencePanel'
import SproutPanel from './components/SproutPanel'
import Footer from './components/Footer'
import { BookmarkIcon } from './components/Icons'
import { NAME_INDEX, SPECIES, primaryNameForSpecies, searchBotanical, speciesById } from './data/botanical'
import { answerQuestion, suggestedQuestions, activeSpecies } from './lib/sprout'
import type { GraphMode } from './lib/graph'
import type { ChatMessage, Selection } from './types'

const DEFAULT_SPECIES = 'azadirachta-indica'
const RECENT_KEY = 'verdantgraph:recent-v1'
const SAVED_KEY = 'verdantgraph:herbarium-v1'

const WELCOME: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text:
    "Hello — I'm Sprout, your botanical research companion for this prototype.\n\nI answer locally from this page's illustrative dataset. No external AI service is connected.\n\nTry a plant (Neem), a regional name (Vembu), or the ambiguous name Brahmi.",
}

const QUICK_LABELS: Record<string, string> = {
  'azadirachta-indica': 'Neem',
  'ocimum-tenuiflorum': 'Tulsi',
  'curcuma-longa': 'Turmeric',
  'withania-somnifera': 'Ashwagandha',
  'aloe-vera': 'Aloe vera',
  'bacopa-monnieri': 'Bacopa monnieri',
  'centella-asiatica': 'Centella asiatica',
}

function readList(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((item): item is string => typeof item === 'string')
  } catch {
    return []
  }
}

const scrollToId = (id: string) => {
  window.setTimeout(() => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, 70)
}

export default function App() {
  const [submitted, setSubmitted] = useState('')
  const [selection, setSelection] = useState<Selection | null>({ type: 'species', id: DEFAULT_SPECIES })
  const [focusSpeciesId, setFocusSpeciesId] = useState(DEFAULT_SPECIES)
  const [mode, setMode] = useState<GraphMode>('focus')
  const [recent, setRecent] = useState<string[]>(() => readList(RECENT_KEY))
  const [saved, setSaved] = useState<string[]>(() => readList(SAVED_KEY))
  const [sproutOpen, setSproutOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME])
  const [thinking, setThinking] = useState(false)
  const timers = useRef<number[]>([])

  const hits = useMemo(() => searchBotanical(submitted), [submitted])

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_KEY, JSON.stringify(saved))
    } catch {
      /* storage may be unavailable — the prototype still works */
    }
  }, [saved])

  useEffect(() => {
    return () => {
      timers.current.forEach((timer) => window.clearTimeout(timer))
    }
  }, [])

  const runSearch = (raw: string) => {
    const query = raw.trim()
    if (!query) return
    setSubmitted(query)
    setRecent((previous) => {
      const next = [query, ...previous.filter((item) => item.toLowerCase() !== query.toLowerCase())].slice(0, 5)
      try {
        window.localStorage.setItem(RECENT_KEY, JSON.stringify(next))
      } catch {
        /* ignore storage errors */
      }
      return next
    })
    scrollToId('results')
  }

  const openSpecies = (id: string) => {
    setSelection({ type: 'species', id })
    setFocusSpeciesId(id)
    setMode('focus')
    scrollToId('workspace')
  }

  const openName = (nodeId: string) => {
    const group = NAME_INDEX.get(nodeId)
    if (group) {
      setFocusSpeciesId(group.records[0].species.id)
      setMode('focus')
    }
    setSelection({ type: 'name', id: nodeId })
    scrollToId('workspace')
  }

  const focusSpecies = (id: string) => {
    setFocusSpeciesId(id)
    setSelection({ type: 'species', id })
    setMode('focus')
  }

  const toggleSave = (id: string) => {
    setSaved((previous) => (previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id]))
  }

  const sendMessage = (raw: string) => {
    const text = raw.trim()
    if (!text) return
    const context = { selection, focusSpeciesId, lastQuery: submitted }
    setMessages((previous) => [...previous, { id: `user-${Date.now()}`, role: 'user', text }])
    setThinking(true)
    const timer = window.setTimeout(() => {
      const reply = answerQuestion(text, context)
      setMessages((previous) => [...previous, { id: `sprout-${Date.now()}`, role: 'assistant', text: reply }])
      setThinking(false)
    }, 520)
    timers.current.push(timer)
  }

  const openSprout = (question?: string) => {
    setSproutOpen(true)
    if (question) sendMessage(question)
  }

  const contextSpecies = activeSpecies({ selection, focusSpeciesId, lastQuery: submitted })
  const suggestions = suggestedQuestions({ selection, focusSpeciesId, lastQuery: submitted })
  const savedSpecies = saved.map((id) => speciesById(id)).filter((species) => Boolean(species))

  return (
    <div className="min-h-screen bg-ivory">
      <Header onAskSprout={() => openSprout()} savedCount={saved.length} sproutOpen={sproutOpen} />

      <main>
        <Hero onSearch={runSearch} recent={recent} onAskSprout={() => openSprout()} />
        <Problems />

        <SearchResults
          query={submitted}
          hits={hits}
          onOpenSpecies={openSpecies}
          onOpenName={openName}
          onAskSprout={(question) => openSprout(question)}
          onSearch={runSearch}
        />

        <section id="workspace" className="scroll-mt-24">
          <div className="mx-auto max-w-[1240px] px-5 pb-14 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-5 border-t border-line pt-8">
              <div>
                <p className="eyebrow">Explore</p>
                <h2 className="mt-2 font-display text-[30px] leading-tight text-forest sm:text-[36px]">
                  Follow the connections
                </h2>
                <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-muted">
                  Every node is an identity, a name, a language, a region or a demo evidence record. Select one, then
                  read the relationships in the evidence panel.
                </p>
              </div>
              <p className="hidden text-right text-[10px] uppercase leading-relaxed tracking-[0.14em] text-muted sm:block">
                Illustrative demo atlas
                <br />
                <span className="text-forest-soft">7 species · shared names kept separate</span>
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-[9.5px] uppercase tracking-[0.16em] text-muted">Species</span>
              {SPECIES.map((species) => {
                const selected = selection?.type === 'species' && selection.id === species.id
                return (
                  <button
                    key={species.id}
                    type="button"
                    onClick={() => focusSpecies(species.id)}
                    title={`${species.scientificName} · ${species.family}`}
                    className={`chip ${
                      selected
                        ? '!border-forest !bg-forest !text-paper shadow-[0_10px_20px_-16px_rgba(23,53,42,0.9)]'
                        : ''
                    }`}
                  >
                    {QUICK_LABELS[species.id] ?? primaryNameForSpecies(species.id)?.name ?? species.scientificName}
                  </button>
                )
              })}
            </div>

            {savedSpecies.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2 rounded-2xl border border-sage-deep/40 bg-sage/20 px-3.5 py-2.5">
                <span className="flex items-center gap-1.5 text-[9.5px] uppercase tracking-[0.14em] text-forest-soft">
                  <BookmarkIcon className="h-3.5 w-3.5" filled />
                  Herbarium
                </span>
                {savedSpecies.map((species) =>
                  species ? (
                    <button
                      key={species.id}
                      type="button"
                      onClick={() => openSpecies(species.id)}
                      className="rounded-full border border-sage-deep/40 bg-paper px-2.5 py-1 text-[11px] text-forest-soft transition hover:border-green hover:text-forest"
                    >
                      {QUICK_LABELS[species.id] ?? species.scientificName}
                    </button>
                  ) : null,
                )}
                <button
                  type="button"
                  onClick={() => setSaved([])}
                  className="ml-auto text-[10px] uppercase tracking-[0.1em] text-muted underline decoration-line underline-offset-4 transition hover:text-forest"
                >
                  Clear
                </button>
              </div>
            )}

            <div className="mt-6 grid gap-5 lg:h-[720px] lg:grid-cols-[minmax(0,1fr)_390px]">
              <GraphPanel
                focusSpeciesId={focusSpeciesId}
                mode={mode}
                onModeChange={setMode}
                selection={selection}
                onSelect={setSelection}
              />
              <EvidencePanel
                selection={selection}
                focusSpeciesId={focusSpeciesId}
                onSelect={setSelection}
                onFocusSpecies={focusSpecies}
                saved={saved}
                onToggleSave={toggleSave}
                onAskSprout={(question) => openSprout(question)}
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <SproutPanel
        open={sproutOpen}
        onOpen={() => setSproutOpen(true)}
        onClose={() => setSproutOpen(false)}
        messages={messages}
        thinking={thinking}
        suggestions={suggestions}
        onSend={sendMessage}
        contextLabel={contextSpecies?.scientificName}
      />
    </div>
  )
}
