import { useState } from 'react'
import type { FormEvent } from 'react'
import { EXAMPLE_SEARCHES } from '../data/examples'
import { ArrowIcon, LeafIcon, SearchIcon, SparkIcon } from './Icons'

type Props = {
  onSearch: (query: string) => void
  recent: string[]
  onAskSprout: () => void
}

export default function Hero({ onSearch, recent, onAskSprout }: Props) {
  const [value, setValue] = useState('')

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!value.trim()) return
    onSearch(value.trim())
  }

  return (
    <section id="top" className="relative overflow-hidden">
      {/* Botanical atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-[-10rem] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(169,187,152,0.35),transparent_65%)] blur-2xl" />
        <div className="absolute right-[-8rem] top-10 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(230,216,184,0.55),transparent_65%)] blur-2xl" />
        <div className="absolute bottom-[-12rem] left-1/3 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(219,228,211,0.6),transparent_70%)] blur-2xl" />
        <LeafIcon className="animate-floaty absolute right-[6%] top-16 hidden h-24 w-24 rotate-[18deg] text-sage-deep/35 lg:block" />
        <LeafIcon className="animate-floaty-slow absolute left-[46%] top-[4rem] h-10 w-10 -rotate-12 text-gold/25" />
        <svg className="absolute bottom-0 left-0 w-full text-sage/50" viewBox="0 0 1440 120" fill="none" preserveAspectRatio="none">
          <path d="M0 96c160-40 260 18 420 4s250-58 420-32 340 58 600 6" stroke="currentColor" strokeWidth="1" />
          <path d="M0 112c190-26 300 10 470-6s260-36 430-16 300 34 540 2" stroke="currentColor" strokeWidth="0.6" opacity="0.7" />
        </svg>
      </div>

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 px-5 pb-12 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10 lg:pb-20">
        <div className="animate-fade-up">
          <h1 className="font-display text-[43px] leading-[0.98] tracking-[-0.02em] text-forest sm:text-[62px] lg:text-[74px]">
            VerdantGraph <span className="italic text-green">AI</span>
          </h1>
          <p className="mt-4 max-w-xl font-display text-[22px] italic leading-snug text-forest-soft/90 sm:text-[26px]">
            Where Botanical Knowledge Connects.
          </p>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
            Search a scientific, common or regional plant name, then follow the graph through languages,
            regions and evidence. VerdantGraph keeps identities and names separate — so you can see exactly
            where a name travels, and where it splits.
          </p>

          <form id="search" onSubmit={submit} className="mt-8 scroll-mt-28">
            <label htmlFor="plant-search" className="sr-only">
              Search plants by scientific, common or regional name
            </label>
            <div className="group flex items-center gap-2 rounded-full border border-line bg-paper/95 p-2 pl-4 shadow-[0_24px_60px_-38px_rgba(23,53,42,0.55)] transition focus-within:border-sage-deep sm:pl-5">
              <SearchIcon className="h-5 w-5 shrink-0 text-green/80" />
              <input
                id="plant-search"
                value={value}
                onChange={(event) => setValue(event.target.value)}
                placeholder="Neem, வேம்பு, Brahmi, Curcuma longa…"
                className="w-full min-w-0 bg-transparent py-2.5 text-[15px] text-ink outline-none placeholder:text-muted/70"
                autoComplete="off"
                spellCheck={false}
              />
              <button type="submit" className="btn-primary shrink-0 !px-5 !py-3">
                <span className="hidden sm:inline">Search the atlas</span>
                <ArrowIcon className="h-4 w-4 sm:hidden" />
              </button>
            </div>
          </form>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[11px] uppercase tracking-[0.16em] text-muted/80">Try</span>
            {EXAMPLE_SEARCHES.map((example) => (
              <button
                key={example.label}
                type="button"
                title={example.note}
                onClick={() => {
                  setValue(example.label)
                  onSearch(example.label)
                }}
                className="chip"
              >
                {example.label}
              </button>
            ))}
          </div>

          {recent.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px] text-muted">
              <span className="uppercase tracking-[0.16em]">Recent</span>
              {recent.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setValue(item)
                    onSearch(item)
                  }}
                  className="rounded-full px-2 py-1 text-forest-soft underline decoration-line underline-offset-4 transition hover:text-green"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Sprout card */}
        <div className="animate-fade-up relative mx-auto w-full max-w-[420px] [animation-delay:120ms]">
          <div aria-hidden="true" className="animate-floaty-slow absolute -inset-6 rounded-[3rem] bg-[radial-gradient(circle_at_30%_20%,rgba(169,187,152,0.45),transparent_60%),radial-gradient(circle_at_75%_85%,rgba(230,216,184,0.55),transparent_65%)]" />
          <div className="card relative overflow-hidden bg-paper/85 p-6 sm:p-7">
            <div className="flex items-start gap-4">
              <div className="relative shrink-0">
                <img
                  src="/assets/sprout.webp"
                  alt="Sprout AI, a small green botanical companion with a leaf on its head"
                  className="h-[92px] w-[92px] rounded-full object-cover ring-1 ring-sage-deep/60 shadow-[0_18px_36px_-24px_rgba(23,53,42,0.7)]"
                />
                <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-paper text-green ring-1 ring-line">
                  <LeafIcon className="h-4 w-4" />
                </span>
              </div>
              <div className="min-w-0">
                <p className="eyebrow">Meet the guide</p>
                <h2 className="mt-1.5 font-display text-[26px] leading-tight text-forest">Sprout AI</h2>
                <p className="mt-1 text-[12px] text-muted">Botanical research companion</p>
              </div>
            </div>
            <p className="mt-5 border-l-2 border-sage-deep/60 pl-4 text-[14px] leading-relaxed text-forest-soft/90">
              “One name can open a whole network. I’ll help you read it — and tell you plainly which parts
              of this record are only illustrative.”
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <button type="button" onClick={onAskSprout} className="btn-primary !py-2.5">
                <SparkIcon className="h-4 w-4" />
                Ask Sprout
              </button>
              <span className="text-[11px] text-muted">Local demo assistant · no external AI</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
