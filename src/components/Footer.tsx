import { LeafIcon } from './Icons'

export default function Footer() {
  return (
    <footer className="border-t border-line bg-cream/35">
      <div className="mx-auto grid max-w-[1240px] gap-8 px-5 py-10 sm:px-8 md:grid-cols-[1.25fr_0.75fr]">
        <div>
          <div className="flex items-center gap-3">
            <img
              src="/assets/sprout.webp"
              alt=""
              className="h-9 w-9 rounded-full object-cover ring-1 ring-sage-deep/50"
            />
            <div>
              <p className="font-display text-[17px] leading-none text-forest">
                VerdantGraph <span className="text-green">AI</span>
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-muted">Where botanical knowledge connects</p>
            </div>
          </div>
          <p className="mt-4 max-w-lg text-[12px] leading-relaxed text-muted">
            This is a working prototype, not a research database. All species records, name/language/region
            associations and “source” entries are <strong className="font-medium text-forest-soft">illustrative demonstration data</strong>.
            No publication, citation, licence, database export or verified regional mapping is represented anywhere in
            this build.
          </p>
        </div>
        <div className="space-y-4 text-[11.5px] leading-relaxed text-muted">
          <div>
            <p className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-gold">Used for orientation</p>
            <p className="mt-1.5">
              Scientific binomials, author citations and family placements are conventional botanical nomenclature. They
              are still shown as demo records and should be checked against a current taxonomic authority.
            </p>
          </div>
          <div>
            <p className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-gold">Read the evidence panel</p>
            <p className="mt-1.5 flex items-start gap-1.5">
              <LeafIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-green" />
              Every record carries an “illustrative · unverified” badge. Shared names such as ब्राह्मी are deliberately
              kept as separate candidate species.
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-line/80">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-2 px-5 py-4 text-[10.5px] text-muted sm:px-8">
          <span>VerdantGraph AI · interactive prototype</span>
          <span>Sprout is a local rule-based assistant; no external AI API is connected.</span>
        </div>
      </div>
    </footer>
  )
}
