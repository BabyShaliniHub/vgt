import {
  NAME_INDEX,
  SPECIES,
  groupsForSpecies,
  languageById,
  primaryNameForSpecies,
  regionById,
  searchBotanical,
  sourceById,
  speciesById,
} from '../data/botanical'
import type { NameGroup, Species } from '../data/botanical'
import type { Selection } from '../types'

export interface SproutContext {
  selection: Selection | null
  focusSpeciesId: string
  lastQuery: string
}

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()

function shortName(species: Species): string {
  const english = species.names.find((n) => n.language === 'english' && n.type !== 'trade')
  return english?.name ?? species.scientificName.split(' ')[0]
}

function namesLine(species: Species, limit = 5): string {
  const list = species.names
    .map((n) => `${n.name}${n.roman ? ` (${n.roman})` : ''} · ${languageById.get(n.language)?.label ?? n.language}`)
    .slice(0, limit)
  const remaining = species.names.length - list.length
  return `${list.join('\n')}${remaining > 0 ? `\n…and ${remaining} more in the graph.` : ''}`
}

function ambiguityAnswer(group: NameGroup): string {
  const candidates = group.records
    .map((r) => `• ${r.species.scientificName} — ${r.species.family} (${r.species.familyCommon})`)
    .join('\n')
  return `“${group.display}”${group.roman ? ` (${group.roman})` : ''} is a genuinely ambiguous name in this dataset. It points to more than one botanical identity, so the prototype keeps the candidates separate rather than merging them:\n\n${candidates}\n\nContext usually decides the meaning: which tradition, region, or product the name is being used in. Even then, a name alone is never proof of identity. In this demo, the Brahmi case is illustrative — it is not a verified usage record.`
}

function groupForSpecies(species: Species): NameGroup[] {
  return groupsForSpecies(species.id)
}

function sharedGroups(species: Species): NameGroup[] {
  return groupForSpecies(species).filter((g) => g.records.length > 1)
}

function overview(species: Species): string {
  const alt = primaryNameForSpecies(species.id)
  const shared = sharedGroups(species)
  const lines = [
    `${species.scientificName} ${species.author} is in ${species.family} (${species.familyCommon}).`,
    alt && alt.language === 'english' ? `Its common English name here is ${alt.name}.` : '',
    species.summary,
    `This demo record connects ${species.names.length} name entries across ${new Set(species.names.map((n) => n.language)).size} languages.`,
  ].filter(Boolean)
  const note = shared.length
    ? `\n\nOne caution: “${shared[0].display}” also points to another species in this prototype, so do not treat the name as a unique key.`
    : '\n\nThe mapping is illustrative demo data — it is not a verified botanical record.'
  return lines.join(' ') + note
}

function selectionSummary(ctx: SproutContext): string | null {
  if (!ctx.selection) return null
  const selection = ctx.selection
  if (selection.type === 'species') {
    const species = speciesById(selection.id)
    if (!species) return null
    const english = primaryNameForSpecies(species.id)
    return `You currently have ${species.scientificName} selected. In this dataset it is also known as ${english?.name ?? '—'} (${species.family}). Ask me about its other names, the languages they sit in, or the demo sources attached to it.`
  }
  if (selection.type === 'name') {
    const group = NAME_INDEX.get(selection.id)
    if (!group) return null
    if (group.records.length > 1) return ambiguityAnswer(group)
    return `“${group.display}”${group.roman ? ` (${group.roman})` : ''} is attached to ${group.records[0].species.scientificName} in ${group.records[0].species.family}, in ${languageById.get(group.language)?.label}. It is a ${group.records[0].record.type === 'trade' ? 'trade label' : 'name record'} in the demo graph.`
  }
  if (selection.type === 'language') {
    const language = languageById.get(selection.id)
    return `${language?.label ?? selection.id} is a language node. It connects to every name string this demo dataset records in ${language?.script ?? 'that script'}. Select a connected name node to see which species it resolves to.`
  }
  if (selection.type === 'region') {
    const region = regionById.get(selection.id)
    return `${region?.label ?? selection.id} is a region node. In the demo graph it groups name records that are loosely tied to that linguistic region. These mappings are illustrative, not verified.`
  }
  const source = sourceById.get(selection.id)
  if (source) {
    return `${source.label} is a provenance category in this prototype, not a publication. ${source.note}`
  }
  return null
}

function findNameGroupInQuestion(question: string): NameGroup | null {
  const q = normalize(question)
  let best: { group: NameGroup; weight: number } | null = null
  for (const group of NAME_INDEX.values()) {
    const terms = [group.display, group.roman ?? '']
    for (const term of terms) {
      const normalized = normalize(term)
      if (normalized.length < 3) continue
      if (q.includes(normalized)) {
        const weight = group.records.length > 1 ? 10 : 4
        if (!best || weight > best.weight) best = { group, weight }
      }
    }
  }
  return best?.group ?? null
}

function findSpeciesInQuestion(question: string): Species | null {
  const q = normalize(question)
  for (const species of SPECIES) {
    const sci = normalize(species.scientificName)
    if (q.includes(sci) || q.includes(sci.split(' ')[0])) return species
  }
  for (const species of SPECIES) {
    for (const name of species.names) {
      if (name.language !== 'english') continue
      const term = normalize(name.name)
      if (term.length >= 4 && q.includes(term)) return species
    }
  }
  return null
}

export function activeSpecies(ctx: SproutContext): Species | undefined {
  if (ctx.selection?.type === 'species') return speciesById(ctx.selection.id)
  if (ctx.selection?.type === 'name') {
    const group = NAME_INDEX.get(ctx.selection.id)
    if (group && group.records.length === 1) return group.records[0].species
  }
  return speciesById(ctx.focusSpeciesId)
}

export function suggestedQuestions(ctx: SproutContext): string[] {
  const species = activeSpecies(ctx)
  const suggestions: string[] = []
  if (species) {
    suggestions.push(`What is ${shortName(species)} also called?`)
    suggestions.push(`Which family does ${shortName(species)} belong to?`)
  }
  suggestions.push('Why is “Brahmi” ambiguous?')
  suggestions.push('Are these sources verified?')
  suggestions.push('How do I read the graph?')
  return suggestions.slice(0, 5)
}

/**
 * Greeting detection runs before any plant-context lookup, so a greeting can
 * never be answered with the currently selected species.
 * Handles capitalisation, repeated letters (hiiii, helloooo) and an optional
 * “sprout” / “there” suffix.
 */
const GREETING_PATTERN =
  /^(?:hi+|hey+|heya+|hello+|hallo+|hai+|vanakkam|namaste+|namaskar+|hola+|greetings?|good\s+(?:morning|evening|afternoon|day))\b/i

const GREETING_FILLER = new Set(['sprout', 'sprouty', 'there', 'bot', 'friend', 'ai', 'again', 'everyone', 'all'])

function isPureGreeting(raw: string): boolean {
  const cleaned = raw.trim().replace(/\s+/g, ' ')
  const match = cleaned.match(GREETING_PATTERN)
  if (!match) return false
  const remainder = cleaned
    .slice(match[0].length)
    .toLowerCase()
    .replace(/[^a-z\s]/g, ' ')
    .trim()
  if (!remainder) return true
  return remainder
    .split(' ')
    .filter(Boolean)
    .every((word) => GREETING_FILLER.has(word))
}

function greetingReply(raw: string): string {
  const lower = raw.toLowerCase()
  if (/hel+o|hallo|good\s+(?:morning|evening|afternoon|day)/.test(lower)) {
    return 'Hey there! 🌿 Ready to explore some botanical connections? You can ask me about plant names, species or the knowledge graph.'
  }
  return "Hello! 🌱 It's lovely to see you! I'm Sprout, your botanical research companion. What plant or botanical name would you like to explore today?"
}

export function answerQuestion(question: string, ctx: SproutContext): string {
  const q = normalize(question)
  if (!q) return 'Ask me about a plant, a name, or how the graph works.'

  if (isPureGreeting(question)) {
    return greetingReply(question)
  }

  if (/\b(thank|thanks|dhanyavad|shukriya)\b/.test(q)) {
    return `You’re welcome. If you want to keep exploring, select a node in the graph and I’ll work from what you have selected.`
  }

  const mentionedSpecies = findSpeciesInQuestion(question)
  if (mentionedSpecies) {
    return overview(mentionedSpecies)
  }

  const mentionedGroup = findNameGroupInQuestion(question)
  if (mentionedGroup) {
    if (mentionedGroup.records.length > 1) return ambiguityAnswer(mentionedGroup)
    const { species, record } = mentionedGroup.records[0]
    const language = languageById.get(record.language)
    const region = record.region ? regionById.get(record.region) : undefined
    return `“${record.name}”${record.roman ? ` (${record.roman})` : ''} is recorded in this demo as a ${record.type === 'trade' ? 'trade label' : 'name'} for ${species.scientificName} (${species.family}).\n\nLanguage: ${language?.label ?? record.language} (${language?.script ?? 'script'})${region ? `\nRegion: ${region.label}` : ''}\n\nThe mapping is illustrative and unverified. Open the name node in the graph to see the language and region edges, or select the species to see its other names.`
  }

  if (/(ambig|multiple species|more than one|two species|same name|confus)/.test(q)) {
    return `A traditional or common name is a label, not a taxonomic key. The same label can be used for different plants in different traditions, regions, or markets — and one plant can accumulate many labels.\n\nIn this prototype, “ब्राह्मी” (brāhmī) is the deliberate example: it connects to both Bacopa monnieri (Plantaginaceae) and Centella asiatica (Apiaceae). The graph keeps them as separate species nodes sharing one name node, with a “flagged by” edge to an ambiguity demo record.\n\nI will never merge those identities automatically. Search “Brahmi” to see the candidates side by side.`
  }

  if (/(family|taxonom|genus|scientific|botanical name|nomenclature|author)/.test(q)) {
    const species = activeSpecies(ctx)
    if (species) {
      return `${species.scientificName} ${species.author} is placed in the family ${species.family} (${species.familyCommon}).\n\nIn this dataset it appears with ${species.names.length} name entries. Family placement is shown for orientation; for real botanical work, confirm it against a current taxonomic authority. The demo provenance node “Demo · Taxonomy” repeats that caveat.`
    }
    return `Scientific names are binomials: genus + specific epithet, followed by the author citation. Family placement gives you the wider botanical context.\n\nIn this prototype, families range from Meliaceae (Neem) to Apiaceae (Centella asiatica). All taxonomic detail is demo orientation data — verify against a current authority.`
  }

  if (/(source|citation|evidence|verif|trust|licen|reference|real data|fake)/.test(q)) {
    return `Honest answer: nothing in this prototype is a verified citation.\n\nAll five “source” nodes are provenance CATEGORIES — nomenclature, regional lexical, trade-name, taxonomic outline, and an ambiguity case note. None is a publication, database export, licence, or source record. Every record is labelled illustrative demo data.\n\nThe evidence panel always shows a verification badge so you can tell the difference. A production version would attach real, licensed records with stable identifiers — this build deliberately does not invent them.`
  }

  if (/(region|language|tamil|hindi|sanskrit|kannada|telugu|bengali|marathi|gujarati|where|spoken)/.test(q)) {
    const species = activeSpecies(ctx)
    if (species) {
      const regions = new Set<string>()
      for (const name of species.names) {
        if (name.region) regions.add(regionById.get(name.region)?.label ?? name.region)
      }
      return `For ${species.scientificName}, the demo dataset records names in ${new Set(species.names.map((n) => languageById.get(n.language)?.label)).size} languages${regions.size ? `, loosely tied to: ${[...regions].join(', ')}` : ''}.\n\n${namesLine(species, 6)}\n\nLanguage nodes are shown as ellipses in the graph, region nodes as sage ellipses. Treat every language/region mapping as illustrative rather than a documented usage claim.`
    }
    return `Use the language and region nodes at the outer rings of the graph to see which names sit in which context. Each mapping is illustrative demo data, not a verified regional survey.`
  }

  if (/(graph|node|legend|reset|zoom|how.*(use|read|work)|navigate)/.test(q)) {
    return `The graph is interactive. Scroll or pinch to zoom, drag the canvas to pan, and click any node to select it.\n\nNode types: forest hexagons are botanical species; paper-coloured ovals are name strings; gold ellipses are languages; sage ellipses are regions; clay tags are demo provenance records.\n\nSelecting a node fades everything except its direct neighbours and fills the evidence panel. “Focus” shows one plant’s star plus any species that share a name with it; “All records” shows the whole demo network. Use “Reset view” to refit the canvas.`
  }

  if (/(herbarium|save|bookmark)/.test(q)) {
    return `Use “Save to herbarium” in the evidence panel. Saves are kept in your browser’s local storage only — nothing leaves this device. Saved plants appear as chips above the graph and in the header count.`
  }

  if (/(what can you|what do you do|help|capabl|who are you)/.test(q)) {
    return `I’m Sprout, a local rule-based assistant for this prototype. I can:\n\n• resolve a name to its candidate species\n• explain why a name is ambiguous\n• list names, languages and loose regions for the selected plant\n• explain family placement and the graph structure\n• be explicit about what is and is not verified\n\nI do not call an external AI service, and I will not invent citations.`
  }

  if (/\b(this|selected|current|selection)\b/.test(q)) {
    const selected = selectionSummary(ctx)
    if (selected) return `${selected}\n\nI can also explain name ambiguity, the graph nodes, or exactly what the demo “sources” mean.`
  }

  return `I’m not quite sure I caught that one. 🌿 I can help with the plants and names in this demo dataset — for example Neem, Tulsi, Turmeric, Ashwagandha, Aloe vera, Bacopa and Centella, including the Brahmi ambiguity.\n\nTry: “What is Vembu?” · “Why can one name mean two plants?” · “Are these sources verified?”`
}

export function startForSelection(selection: Selection | null): string {
  if (!selection) return 'Try selecting a node in the graph first.'
  if (selection.type === 'species') {
    const species = speciesById(selection.id)
    if (species) return `Tell me about ${shortName(species)}`
  }
  if (selection.type === 'name') {
    const group = NAME_INDEX.get(selection.id)
    if (group) return `What does “${group.display}” mean here?`
  }
  return 'How does this relationship work?'
}

export function querySuggestions(query: string): string[] {
  const hits = searchBotanical(query)
  if (!hits.length) return ['Why is “Brahmi” ambiguous?', 'Are these sources verified?']
  const first = hits[0]
  if (first.kind === 'ambiguous') {
    return [`Why can “${first.display}” mean more than one plant?`, 'How do I read the graph?']
  }
  return [`What is ${shortName(first.species)} also called?`, `Which family does ${shortName(first.species)} belong to?`]
}

export const sourceNote = (id: string) => sourceById.get(id)?.note ?? ''
