import { SparkIcon } from './Icons'

type Props = {
  onAskSprout: () => void
  savedCount: number
  sproutOpen: boolean
}

export default function Header({ onAskSprout, savedCount, sproutOpen }: Props) {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-ivory/85 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="group flex min-w-0 items-center gap-3">
          <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-sage ring-1 ring-sage-deep/70 transition group-hover:ring-green">
            <img
              src="/assets/sprout.webp"
              alt="Sprout, the VerdantGraph botanical companion"
              className="h-full w-full scale-[1.15] object-cover"
            />
          </span>
          <span className="min-w-0 leading-none">
            <span className="block truncate font-display text-[19px] font-semibold tracking-[-0.01em] text-forest sm:text-[21px]">
              VerdantGraph <span className="text-green">AI</span>
            </span>
            <span className="mt-1.5 block truncate text-[10px] uppercase tracking-[0.2em] text-muted">
              Where botanical knowledge connects
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-[13px] text-forest-soft md:flex">
          <a className="transition hover:text-green" href="#search">
            Search
          </a>
          <a className="transition hover:text-green" href="#workspace">
            Knowledge graph
          </a>
          <a className="transition hover:text-green" href="#about">
            Evidence policy
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {savedCount > 0 && (
            <span className="hidden items-center gap-1.5 rounded-full border border-sage-deep/50 bg-sage/40 px-3 py-1.5 text-[11px] text-forest-soft sm:inline-flex">
              Herbarium <strong className="font-semibold text-forest">{savedCount}</strong>
            </span>
          )}
          <button type="button" onClick={onAskSprout} className="btn-ghost !py-2 !pl-1.5 !pr-3.5" aria-expanded={sproutOpen}>
            <img src="/assets/sprout.webp" alt="" className="h-7 w-7 rounded-full object-cover" />
            <SparkIcon className="h-3.5 w-3.5 text-gold" />
            <span className="hidden sm:inline">Ask Sprout</span>
          </button>
        </div>
      </div>
    </header>
  )
}
