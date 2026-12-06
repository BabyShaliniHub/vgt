import {
  NAME_INDEX,
  SPECIES,
  languageById,
  nodeIdForName,
  regionById,
  sourceById,
  speciesById,
} from '../data/botanical'
import type { Species } from '../data/botanical'
import type { NodeType, Selection } from '../types'

export type GraphMode = 'focus' | 'all'

export interface GNodeData {
  id: string
  label: string
  type: NodeType
  refId: string
  depth: number
}

export interface GEdgeData {
  id: string
  source: string
  target: string
  label: string
}

export interface BuiltGraph {
  nodes: { data: GNodeData }[]
  edges: { data: GEdgeData }[]
  counts: { species: number; names: number; languages: number; regions: number; sources: number }
}

export function nodeIdForSelection(selection: Selection | null): string | null {
  if (!selection) return null
  switch (selection.type) {
    case 'species':
      return `sp:${selection.id}`
    case 'name':
      return selection.id
    case 'language':
      return `lang:${selection.id}`
    case 'region':
      return `region:${selection.id}`
    case 'source':
      return `src:${selection.id}`
  }
}

export function buildGraph(focusSpeciesId: string, mode: GraphMode): BuiltGraph {
  const focus = speciesById(focusSpeciesId) ?? SPECIES[0]
  const showAll = mode === 'all'

  const speciesScope: Species[] = showAll ? [...SPECIES] : [focus]
  if (!showAll) {
    for (const name of focus.names) {
      const group = NAME_INDEX.get(nodeIdForName(name))
      if (!group) continue
      for (const record of group.records) {
        if (!speciesScope.some((s) => s.id === record.species.id)) speciesScope.push(record.species)
      }
    }
  }

  const nodes = new Map<string, GNodeData>()
  const edges = new Map<string, GEdgeData>()
  const counts = { species: 0, names: 0, languages: 0, regions: 0, sources: 0 }
  const countKey: Record<NodeType, keyof typeof counts> = {
    species: 'species',
    name: 'names',
    language: 'languages',
    region: 'regions',
    source: 'sources',
  }

  const addNode = (node: GNodeData) => {
    if (!nodes.has(node.id)) {
      nodes.set(node.id, node)
      counts[countKey[node.type]] += 1
    }
  }

  const addEdge = (source: string, target: string, label: string) => {
    if (!nodes.has(source) || !nodes.has(target)) return
    const id = `${source}->${target}`
    if (!edges.has(id)) edges.set(id, { id, source, target, label })
  }

  const addLanguage = (id: string) => {
    const language = languageById.get(id)
    if (!language) return
    addNode({ id: `lang:${id}`, label: language.label, type: 'language', refId: id, depth: 2 })
  }

  const addRegion = (id: string) => {
    const region = regionById.get(id)
    if (!region) return
    addNode({ id: `region:${id}`, label: region.label, type: 'region', refId: id, depth: 2 })
  }

  const addSource = (id: string) => {
    const source = sourceById.get(id)
    if (!source) return
    addNode({ id: `src:${id}`, label: source.short, type: 'source', refId: id, depth: 3 })
  }

  for (const species of speciesScope) {
    addNode({
      id: `sp:${species.id}`,
      label: species.scientificName,
      type: 'species',
      refId: species.id,
      depth: 0,
    })
    for (const sourceId of species.sources) {
      addSource(sourceId)
      addEdge(`sp:${species.id}`, `src:${sourceId}`, 'demo source')
    }
  }

  const nameIds = new Set<string>()
  for (const species of speciesScope) {
    for (const name of species.names) {
      const nodeId = nodeIdForName(name)
      const group = NAME_INDEX.get(nodeId)
      if (!group) continue
      const shared = group.records.length > 1
      if (showAll || species.id === focus.id || (shared && speciesScope.some((s) => s.id === species.id))) {
        nameIds.add(nodeId)
      }
    }
  }

  for (const nodeId of nameIds) {
    const group = NAME_INDEX.get(nodeId)
    if (!group) continue
    const label = group.roman ? `${group.display}\n${group.roman}` : group.display
    addNode({ id: nodeId, label, type: 'name', refId: nodeId, depth: 1 })
    for (const record of group.records) {
      if (speciesScope.some((s) => s.id === record.species.id)) {
        addEdge(`sp:${record.species.id}`, nodeId, 'has name')
      }
    }
    addLanguage(group.language)
    addEdge(nodeId, `lang:${group.language}`, 'written in')
    for (const record of group.records) {
      if (record.record.region) {
        addRegion(record.record.region)
        addEdge(nodeId, `region:${record.record.region}`, 'used in')
      }
    }
    if (group.records.length > 1) {
      addSource('ambiguity')
      addEdge(nodeId, 'src:ambiguity', 'flagged by')
    }
  }

  return {
    nodes: [...nodes.values()].map((data) => ({ data })),
    edges: [...edges.values()].map((data) => ({ data })),
    counts,
  }
}
