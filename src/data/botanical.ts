/**
 * Illustrative botanical dataset for the VerdantGraph AI prototype.
 *
 * IMPORTANT — HONESTY NOTE
 * Everything here is demonstration data assembled for this prototype.
 * Name/language/region mappings are illustrative, NOT independently verified
 * research. No publication, citation, licence or verified source record is
 * represented by the entries below. The "sources" are provenance CATEGORIES,
 * not real publications.
 */

export interface Language {
  id: string
  label: string
  script: string
}

export interface Region {
  id: string
  label: string
}

export interface SourceRecord {
  id: string
  label: string
  short: string
  note: string
}

export type NameType = 'common' | 'vernacular' | 'trade' | 'synonym'

export interface NameRecord {
  name: string
  roman?: string
  language: string
  region?: string
  type: NameType
  note?: string
}

export interface Species {
  id: string
  scientificName: string
  author: string
  family: string
  familyCommon: string
  synonyms: string[]
  summary: string
  names: NameRecord[]
  sources: string[]
}

export const LANGUAGES: Language[] = [
  { id: 'english', label: 'English', script: 'Latin' },
  { id: 'hindi', label: 'Hindi', script: 'Devanagari' },
  { id: 'sanskrit', label: 'Sanskrit', script: 'Devanagari' },
  { id: 'tamil', label: 'Tamil', script: 'Tamil' },
  { id: 'kannada', label: 'Kannada', script: 'Kannada' },
  { id: 'telugu', label: 'Telugu', script: 'Telugu' },
  { id: 'bengali', label: 'Bengali', script: 'Bengali' },
  { id: 'marathi', label: 'Marathi', script: 'Devanagari' },
  { id: 'gujarati', label: 'Gujarati', script: 'Gujarati' },
]

export const REGIONS: Region[] = [
  { id: 'pan-india', label: 'Pan-India' },
  { id: 'hindi-belt', label: 'Hindi belt' },
  { id: 'tamil-region', label: 'Tamil-speaking region' },
  { id: 'karnataka', label: 'Karnataka' },
  { id: 'andhra-telangana', label: 'Andhra–Telangana' },
  { id: 'bengal', label: 'Bengal' },
  { id: 'gujarat', label: 'Gujarat' },
]

export const SOURCES: SourceRecord[] = [
  {
    id: 'nomenclature',
    label: 'Demo · Nomenclature record',
    short: 'Demo · Nomenclature',
    note: 'Scientific name strings and author citations are assembled for this prototype. This is not a publication, database export or verified nomenclatural record.',
  },
  {
    id: 'lexical',
    label: 'Demo · Regional lexical note',
    short: 'Demo · Lexical',
    note: 'Vernacular name / language / region pairs are illustrative mappings for demonstration only. They have not been field-checked or verified against a lexical survey.',
  },
  {
    id: 'trade',
    label: 'Demo · Trade-name note',
    short: 'Demo · Trade name',
    note: 'Illustrates how a market or trade label can differ from a botanical identity. No market survey was conducted and no source is being cited.',
  },
  {
    id: 'taxonomy',
    label: 'Demo · Taxonomic outline',
    short: 'Demo · Taxonomy',
    note: 'Family placement is shown for orientation only. For real botanical work, confirm against a current taxonomic authority.',
  },
  {
    id: 'ambiguity',
    label: 'Demo · Ambiguity case note',
    short: 'Demo · Ambiguity',
    note: 'Marks a name that this prototype deliberately uses to illustrate ambiguity. It is a demo annotation, not published evidence of usage.',
  },
]

export const SPECIES: Species[] = [
  {
    id: 'azadirachta-indica',
    scientificName: 'Azadirachta indica',
    author: 'A.Juss.',
    family: 'Meliaceae',
    familyCommon: 'mahogany family',
    synonyms: ['Melia azadirachta L.'],
    summary:
      'An evergreen tree of the mahogany family, widely planted across the Indian subcontinent. It carries a long, regionally varied set of names — a clear example of one botanical identity reached through many names.',
    names: [
      { name: 'Neem', language: 'english', region: 'pan-india', type: 'common' },
      { name: 'नीम', roman: 'nīm', language: 'hindi', region: 'hindi-belt', type: 'vernacular' },
      { name: 'निम्ब', roman: 'nimba', language: 'sanskrit', type: 'vernacular' },
      { name: 'வேம்பு', roman: 'vēmpu', language: 'tamil', region: 'tamil-region', type: 'vernacular' },
      { name: 'ಬೇವು', roman: 'bēvu', language: 'kannada', region: 'karnataka', type: 'vernacular' },
      { name: 'వేప', roman: 'vēpa', language: 'telugu', region: 'andhra-telangana', type: 'vernacular' },
      { name: 'নিম', roman: 'nim', language: 'bengali', region: 'bengal', type: 'vernacular' },
      { name: 'कडुनिंब', roman: 'kaḍunimb', language: 'marathi', type: 'vernacular' },
      { name: 'લીમડો', roman: 'līmaḍo', language: 'gujarati', region: 'gujarat', type: 'vernacular' },
    ],
    sources: ['nomenclature', 'lexical', 'taxonomy'],
  },
  {
    id: 'ocimum-tenuiflorum',
    scientificName: 'Ocimum tenuiflorum',
    author: 'L.',
    family: 'Lamiaceae',
    familyCommon: 'mint family',
    synonyms: ['Ocimum sanctum L.'],
    summary:
      'An aromatic basil grown in households and gardens across India. The older scientific name Ocimum sanctum is still widely encountered, which makes it a useful example of a synonym pointing to one current identity.',
    names: [
      { name: 'Holy basil', language: 'english', region: 'pan-india', type: 'common' },
      { name: 'तुलसी', roman: 'tulsī', language: 'hindi', region: 'hindi-belt', type: 'vernacular' },
      { name: 'तुलसी', roman: 'tulsī', language: 'sanskrit', type: 'vernacular' },
      { name: 'துளசி', roman: 'tuḷaci', language: 'tamil', region: 'tamil-region', type: 'vernacular' },
      { name: 'ತುಳಸಿ', roman: 'tuḷasi', language: 'kannada', region: 'karnataka', type: 'vernacular' },
      { name: 'తులసి', roman: 'tulasi', language: 'telugu', region: 'andhra-telangana', type: 'vernacular' },
      { name: 'তুলসী', roman: 'tulasī', language: 'bengali', region: 'bengal', type: 'vernacular' },
    ],
    sources: ['nomenclature', 'lexical', 'taxonomy'],
  },
  {
    id: 'curcuma-longa',
    scientificName: 'Curcuma longa',
    author: 'L.',
    family: 'Zingiberaceae',
    familyCommon: 'ginger family',
    synonyms: [],
    summary:
      'A rhizomatous herb of the ginger family. Its yellow rhizome is used as a spice and dye, and the plant appears under distinct names in each regional language of this demo dataset.',
    names: [
      { name: 'Turmeric', language: 'english', region: 'pan-india', type: 'common' },
      { name: 'हल्दी', roman: 'haldī', language: 'hindi', region: 'hindi-belt', type: 'vernacular' },
      { name: 'हरिद्रा', roman: 'haridrā', language: 'sanskrit', type: 'vernacular' },
      { name: 'மஞ்சள்', roman: 'mañcaḷ', language: 'tamil', region: 'tamil-region', type: 'vernacular' },
      { name: 'ಅರಿಶಿನ', roman: 'ariśina', language: 'kannada', region: 'karnataka', type: 'vernacular' },
      { name: 'పసుపు', roman: 'pasupu', language: 'telugu', region: 'andhra-telangana', type: 'vernacular' },
      { name: 'হলুদ', roman: 'holud', language: 'bengali', region: 'bengal', type: 'vernacular' },
      { name: 'हळद', roman: 'haḷad', language: 'marathi', type: 'vernacular' },
    ],
    sources: ['nomenclature', 'lexical', 'taxonomy'],
  },
  {
    id: 'withania-somnifera',
    scientificName: 'Withania somnifera',
    author: '(L.) Dunal',
    family: 'Solanaceae',
    familyCommon: 'nightshade family',
    synonyms: [],
    summary:
      'A drought-tolerant shrub of the nightshade family. Its trade name is derived from Sanskrit, and in this prototype it is also listed under an English trade label — an example of a commercial name that is not a botanical identity.',
    names: [
      { name: 'Ashwagandha', language: 'english', region: 'pan-india', type: 'common' },
      { name: 'Indian ginseng', language: 'english', type: 'trade', note: 'Trade label, not a taxonomic name.' },
      { name: 'अश्वगंधा', roman: 'aśvagandhā', language: 'hindi', region: 'hindi-belt', type: 'vernacular' },
      { name: 'अश्वगंधा', roman: 'aśvagandhā', language: 'sanskrit', type: 'vernacular' },
      { name: 'அமுக்கரா', roman: 'amukkarā', language: 'tamil', region: 'tamil-region', type: 'vernacular' },
      { name: 'అశ్వగంధ', roman: 'aśvagandha', language: 'telugu', region: 'andhra-telangana', type: 'vernacular' },
    ],
    sources: ['nomenclature', 'lexical', 'trade'],
  },
  {
    id: 'aloe-vera',
    scientificName: 'Aloe vera',
    author: '(L.) Burm.f.',
    family: 'Asphodelaceae',
    familyCommon: 'aloe family',
    synonyms: [],
    summary:
      'A succulent with fleshy, toothed leaves, widely cultivated and naturalised in warm regions. Two distinct Hindi names appear in this dataset, both pointing back to one species.',
    names: [
      { name: 'Aloe vera', language: 'english', region: 'pan-india', type: 'common' },
      { name: 'घृतकुमारी', roman: 'ghṛtakumārī', language: 'hindi', region: 'hindi-belt', type: 'vernacular' },
      { name: 'ग्वारपाठा', roman: 'gwārpāṭhā', language: 'hindi', region: 'hindi-belt', type: 'vernacular' },
      { name: 'கற்றாழை', roman: 'kaṟṟāḻai', language: 'tamil', region: 'tamil-region', type: 'vernacular' },
      { name: 'కలబంద', roman: 'kalabaṃda', language: 'telugu', region: 'andhra-telangana', type: 'vernacular' },
      { name: 'ಲೋಳೆಸರ', roman: 'lōḷesara', language: 'kannada', region: 'karnataka', type: 'vernacular' },
    ],
    sources: ['nomenclature', 'lexical', 'taxonomy'],
  },
  {
    id: 'bacopa-monnieri',
    scientificName: 'Bacopa monnieri',
    author: '(L.) Wettst.',
    family: 'Plantaginaceae',
    familyCommon: 'plantain family',
    synonyms: ['Bacopa monniera (L.) Pennell'],
    summary:
      'A creeping, moisture-loving herb. In Ayurvedic naming it is frequently called Brahmi, but the label is not used for a single species — this is one of the two interpretations shown in the prototype.',
    names: [
      { name: 'Water hyssop', language: 'english', region: 'pan-india', type: 'common' },
      { name: 'ब्राह्मी', roman: 'brāhmī', language: 'sanskrit', type: 'vernacular' },
      { name: 'ब्राह्मी', roman: 'brāhmī', language: 'hindi', region: 'hindi-belt', type: 'vernacular' },
      { name: 'நீர்ப்பிரமி', roman: 'nīrppirami', language: 'tamil', region: 'tamil-region', type: 'vernacular' },
    ],
    sources: ['nomenclature', 'lexical', 'ambiguity'],
  },
  {
    id: 'centella-asiatica',
    scientificName: 'Centella asiatica',
    author: '(L.) Urb.',
    family: 'Apiaceae',
    familyCommon: 'carrot family',
    synonyms: [],
    summary:
      'A low, kidney-leaved herb of wet ground. In some traditions it is also called Brahmi; in others the distinct name Mandukaparni is preferred. The same string can therefore resolve to two different species.',
    names: [
      { name: 'Gotu kola', language: 'english', region: 'pan-india', type: 'common' },
      { name: 'ब्राह्मी', roman: 'brāhmī', language: 'sanskrit', type: 'vernacular' },
      { name: 'ब्राह्मी', roman: 'brāhmī', language: 'hindi', region: 'hindi-belt', type: 'vernacular' },
      { name: 'मण्डूकपर्णी', roman: 'maṇḍūkaparṇī', language: 'sanskrit', type: 'vernacular' },
      { name: 'வல்லாரை', roman: 'vallārai', language: 'tamil', region: 'tamil-region', type: 'vernacular' },
      { name: 'ಒಂದೆಲಗ', roman: 'oṇḍelaga', language: 'kannada', region: 'karnataka', type: 'vernacular' },
    ],
    sources: ['nomenclature', 'lexical', 'ambiguity'],
  },
]

export const languageById = new Map(LANGUAGES.map((l) => [l.id, l]))
export const regionById = new Map(REGIONS.map((r) => [r.id, r]))
export const sourceById = new Map(SOURCES.map((s) => [s.id, s]))

export function speciesById(id: string): Species | undefined {
  return SPECIES.find((s) => s.id === id)
}

export function nodeIdForName(name: Pick<NameRecord, 'name' | 'language'>): string {
  return `name:${name.language}:${name.name}`
}

export interface NameGroup {
  nodeId: string
  display: string
  roman?: string
  language: string
  records: { species: Species; record: NameRecord }[]
}

/** Groups every name string by language so shared names become one graph node. */
export const NAME_INDEX: Map<string, NameGroup> = (() => {
  const index = new Map<string, NameGroup>()
  for (const species of SPECIES) {
    for (const record of species.names) {
      const nodeId = nodeIdForName(record)
      const existing = index.get(nodeId)
      if (existing) {
        existing.records.push({ species, record })
        if (!existing.roman && record.roman) existing.roman = record.roman
      } else {
        index.set(nodeId, {
          nodeId,
          display: record.name,
          roman: record.roman,
          language: record.language,
          records: [{ species, record }],
        })
      }
    }
  }
  return index
})()

export function groupsForSpecies(id: string): NameGroup[] {
  const species = speciesById(id)
  if (!species) return []
  const seen = new Set<string>()
  const groups: NameGroup[] = []
  for (const name of species.names) {
    const nodeId = nodeIdForName(name)
    if (seen.has(nodeId)) continue
    seen.add(nodeId)
    const group = NAME_INDEX.get(nodeId)
    if (group) groups.push(group)
  }
  return groups
}

export function primaryNameForSpecies(id: string): NameRecord | undefined {
  return speciesById(id)?.names.find((n) => n.language === 'english') ?? speciesById(id)?.names[0]
}

export function unambiguousSpeciesForName(nodeId: string): Species[] {
  return NAME_INDEX.get(nodeId)?.records.map((r) => r.species) ?? []
}

/* ------------------------------------------------------------------ */
/* Search                                                              */
/* ------------------------------------------------------------------ */

export type MatchKind = 'scientific' | 'synonym' | 'common' | 'vernacular' | 'trade'

export interface SpeciesMatch {
  text: string
  roman?: string
  kind: MatchKind
  language?: string
  nameNodeId?: string
}

export interface SpeciesHit {
  kind: 'species'
  species: Species
  matches: SpeciesMatch[]
  score: number
}

export interface AmbiguousHit {
  kind: 'ambiguous'
  nameNodeId: string
  display: string
  roman?: string
  language: string
  candidates: Species[]
  score: number
}

export type SearchHit = SpeciesHit | AmbiguousHit

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()

const scoreOf = (target: string, query: string, base: number): number => {
  if (!target) return 0
  if (target === query) return base
  if (target.startsWith(query)) return base - 12
  if (target.includes(query)) return base - 26
  return 0
}

const kindForName = (record: NameRecord): MatchKind => {
  if (record.type === 'trade') return 'trade'
  if (record.language === 'english') return 'common'
  return 'vernacular'
}

export function searchBotanical(rawQuery: string): SearchHit[] {
  const query = normalize(rawQuery)
  if (query.length < 2) return []

  const speciesHits = new Map<string, SpeciesHit>()
  const addMatch = (species: Species, match: SpeciesMatch, score: number) => {
    const existing = speciesHits.get(species.id)
    if (existing) {
      if (!existing.matches.some((m) => m.text === match.text && m.language === match.language)) {
        existing.matches.push(match)
      }
      existing.score = Math.max(existing.score, score)
    } else {
      speciesHits.set(species.id, { kind: 'species', species, matches: [match], score })
    }
  }

  // Scientific names and synonyms
  for (const species of SPECIES) {
    const sci = normalize(species.scientificName)
    const binomial = sci.split(' ').slice(0, 2).join(' ')
    const genus = sci.split(' ')[0]
    let score = scoreOf(sci, query, 100)
    if (!score) score = scoreOf(binomial, query, 98)
    if (!score && genus.length > 3) score = scoreOf(genus, query, 82)
    if (score) {
      addMatch(species, { text: species.scientificName, kind: 'scientific' }, score)
    }
    for (const synonym of species.synonyms) {
      const synScore = scoreOf(normalize(synonym), query, 95)
      if (synScore) {
        addMatch(species, { text: synonym, kind: 'synonym' }, synScore)
      }
    }
  }

  // Names, grouped so a shared name becomes an ambiguity result
  const ambiguous: AmbiguousHit[] = []
  const ambiguousKeys = new Set<string>()
  for (const group of NAME_INDEX.values()) {
    const base = group.language === 'english' ? 91 : 87
    let best = 0
    for (const candidate of [group.display, group.roman ?? '']) {
      best = Math.max(best, scoreOf(normalize(candidate), query, base))
    }
    if (!best) continue

    if (group.records.length > 1) {
      const key = group.records
        .map((r) => r.species.id)
        .sort()
        .join('|')
      if (ambiguousKeys.has(key)) continue
      ambiguousKeys.add(key)
      ambiguous.push({
        kind: 'ambiguous',
        nameNodeId: group.nodeId,
        display: group.display,
        roman: group.roman,
        language: group.language,
        candidates: group.records.map((r) => r.species),
        score: best,
      })
    } else {
      const { species, record } = group.records[0]
      addMatch(
        species,
        {
          text: record.name,
          roman: record.roman,
          kind: kindForName(record),
          language: record.language,
          nameNodeId: group.nodeId,
        },
        best,
      )
    }
  }

  const orderedSpecies = [...speciesHits.values()].sort((a, b) => b.score - a.score)
  return [...ambiguous.sort((a, b) => b.score - a.score), ...orderedSpecies]
}

export const MATCH_KIND_LABEL: Record<MatchKind, string> = {
  scientific: 'Scientific name',
  synonym: 'Synonym',
  common: 'Common name',
  vernacular: 'Vernacular name',
  trade: 'Trade name',
}
