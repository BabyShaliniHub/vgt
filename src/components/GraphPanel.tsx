import { useEffect, useRef, useState } from 'react'
import cytoscape from 'cytoscape'
import type { Core } from 'cytoscape'
import { SPECIES, primaryNameForSpecies } from '../data/botanical'
import { buildGraph, nodeIdForSelection } from '../lib/graph'
import type { GraphMode } from '../lib/graph'
import type { Selection } from '../types'
import { MinusIcon, PlusIcon, ResetIcon } from './Icons'

const GRAPH_STYLE = [
  {
    selector: 'node',
    style: {
      'background-color': '#dbe4d3',
      'border-color': '#a9bb98',
      'border-width': 1,
      label: 'data(label)',
      color: '#22302a',
      'font-family': 'Inter Variable, system-ui, sans-serif',
      'font-size': 9.5,
      'text-valign': 'center',
      'text-halign': 'center',
      'text-wrap': 'wrap',
      'text-max-width': '104px',
      width: 22,
      height: 22,
      'transition-property': 'opacity, border-width, border-color, background-color',
      'transition-duration': 180,
    },
  },
  {
    selector: 'node[type = "species"]',
    style: {
      shape: 'round-hexagon',
      'background-color': '#2c5140',
      color: '#fffdf6',
      width: 54,
      height: 54,
      'font-family': 'Fraunces Variable, Georgia, serif',
      'font-size': 12.5,
      'font-style': 'italic',
      'text-max-width': '86px',
      'border-color': '#17352a',
      'border-width': 2,
      'text-wrap': 'wrap',
    },
  },
  {
    selector: 'node[type = "name"]',
    style: {
      shape: 'round-rectangle',
      'background-color': '#fffdf6',
      'border-color': '#b9c8ab',
      'border-width': 1.2,
      width: 92,
      height: 36,
      'font-size': 12,
      color: '#2c5140',
      'text-max-width': '104px',
    },
  },
  {
    selector: 'node[type = "language"]',
    style: {
      shape: 'ellipse',
      'background-color': '#efe4c8',
      'border-color': '#c9ad79',
      'border-width': 1.2,
      color: '#6b5124',
      width: 38,
      height: 38,
      'font-size': 10,
      'text-max-width': '58px',
    },
  },
  {
    selector: 'node[type = "region"]',
    style: {
      shape: 'ellipse',
      'background-color': '#dbe4d3',
      'border-color': '#a9bb98',
      'border-width': 1.2,
      color: '#2c5140',
      width: 46,
      height: 46,
      'font-size': 10,
      'text-max-width': '64px',
    },
  },
  {
    selector: 'node[type = "source"]',
    style: {
      shape: 'round-rectangle',
      'background-color': '#f5e9dd',
      'border-color': '#c1a288',
      'border-width': 1.2,
      'border-style': 'dashed',
      color: '#7c5a44',
      width: 108,
      height: 34,
      'font-size': 10,
      'text-max-width': '92px',
    },
  },
  {
    selector: 'edge',
    style: {
      'curve-style': 'bezier',
      width: 1,
      'line-color': '#c3cdb7',
      'target-arrow-shape': 'none',
      label: 'data(label)',
      'font-family': 'Inter Variable, system-ui, sans-serif',
      'font-size': 8,
      color: '#87927c',
      'text-rotation': 'autorotate',
      'text-background-color': '#faf7ee',
      'text-background-opacity': 0.88,
      'text-background-padding': '1px',
      'text-background-shape': 'roundrectangle',
      'transition-property': 'opacity, line-color, width',
      'transition-duration': 180,
    },
  },
  {
    selector: '.faded',
    style: {
      opacity: 0.24,
    },
  },
  {
    selector: 'node.is-selected',
    style: {
      'border-width': 3,
      'border-color': '#b08a48',
      'underlay-color': '#c9a227',
      'underlay-opacity': 0.18,
      'underlay-padding': 8,
      'z-index': 30,
      opacity: 1,
    },
  },
  {
    selector: 'edge.edge-active',
    style: {
      'line-color': '#4f7c46',
      width: 1.9,
      color: '#3f6c38',
      'font-size': 8,
      'text-background-opacity': 1,
      'z-index': 20,
      opacity: 1,
    },
  },
]

function arrangeGraph(live: Core, allRecords: boolean) {
  const nodes = live.nodes()
  const pick = (type: string) => nodes.filter((node) => node.data('type') === type)
  const species = pick('species')
  const names = pick('name')
  const languages = pick('language')
  const regions = pick('region')
  const sources = pick('source')

  const ring = (list: cytoscape.CollectionReturnValue, radius: number, offset = 0, squash = 0.78) => {
    list.forEach((node, index) => {
      const angle = (index / Math.max(1, list.length)) * Math.PI * 2 - Math.PI / 2 + offset
      node.position({ x: Math.cos(angle) * radius, y: Math.sin(angle) * radius * squash })
    })
  }

  if (species.length === 1) {
    species[0].position({ x: 0, y: 0 })
  } else {
    ring(species, allRecords ? 190 : 120, 0, 0.7)
  }

  const nameRadius = allRecords ? 315 : Math.max(160, Math.min(236, 96 + names.length * 16))
  ring(names, nameRadius, 0.08)

  const context = languages.union(regions)
  const contextRadius = nameRadius + (allRecords ? 105 : 80)
  ring(context, contextRadius, 0.3)

  const sourceRadius = contextRadius + (allRecords ? 90 : 70)
  ring(sources, sourceRadius, 0.75)

  live.fit(undefined, allRecords ? 26 : 34)
}

const LEGEND: { label: string; type: Selection['type']; swatch: string; border?: string; dashed?: boolean }[] = [
  { label: 'Botanical species', type: 'species', swatch: 'bg-forest-soft', border: 'border-forest' },
  { label: 'Name string', type: 'name', swatch: 'bg-paper', border: 'border-sage-deep' },
  { label: 'Language', type: 'language', swatch: 'bg-[#efe4c8]', border: 'border-[#c9ad79]' },
  { label: 'Region', type: 'region', swatch: 'bg-sage', border: 'border-sage-deep' },
  { label: 'Demo source', type: 'source', swatch: 'bg-[#f5e9dd]', border: 'border-[#c1a288]', dashed: true },
]

type Props = {
  focusSpeciesId: string
  mode: GraphMode
  onModeChange: (mode: GraphMode) => void
  selection: Selection | null
  onSelect: (selection: Selection | null) => void
}

export default function GraphPanel({ focusSpeciesId, mode, onModeChange, selection, onSelect }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const cyRef = useRef<Core | null>(null)
  const onSelectRef = useRef(onSelect)
  onSelectRef.current = onSelect
  const [counts, setCounts] = useState({ species: 0, names: 0, languages: 0, regions: 0, sources: 0 })

  const focusSpecies = SPECIES.find((species) => species.id === focusSpeciesId) ?? SPECIES[0]
  const focusLabel = primaryNameForSpecies(focusSpecies.id)?.name ?? focusSpecies.scientificName
  const selectedNodeId = nodeIdForSelection(selection)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const cy = cytoscape({
      container,
      style: GRAPH_STYLE as unknown as cytoscape.CytoscapeOptions['style'],
      layout: { name: 'preset' },
      minZoom: 0.28,
      maxZoom: 2.6,
      boxSelectionEnabled: false,
      autoungrabify: false,
      pixelRatio: 'auto',
    })
    cyRef.current = cy
    cy.resize()

    let resizeTimer = 0
    const observer = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        const live = cyRef.current
        if (!live || live.destroyed()) return
        live.resize()
        live.fit(undefined, 48)
      }, 140)
    })
    observer.observe(container)

    cy.on('tap', 'node', (event) => {
      const node = event.target
      onSelectRef.current({
        type: node.data('type') as Selection['type'],
        id: node.data('refId') as string,
      })
    })
    cy.on('tap', (event) => {
      if (event.target === cy) onSelectRef.current(null)
    })

    return () => {
      window.clearTimeout(resizeTimer)
      observer.disconnect()
      cy.destroy()
      cyRef.current = null
    }
  }, [])

  useEffect(() => {
    const cy = cyRef.current
    if (!cy) return
    const graph = buildGraph(focusSpeciesId, mode)
    cy.elements().remove()
    cy.add([...graph.nodes, ...graph.edges] as cytoscape.ElementDefinition[])
    setCounts(graph.counts)

    let frame = 0
    let cancelled = false
    const applyLayout = () => {
      if (cancelled) return
      const live = cyRef.current
      if (!live || live.destroyed()) return
      live.resize()
      arrangeGraph(live, mode === 'all')
    }
    frame = window.requestAnimationFrame(() => {
      frame = window.requestAnimationFrame(applyLayout)
    })

    return () => {
      cancelled = true
      window.cancelAnimationFrame(frame)
    }
  }, [focusSpeciesId, mode])

  useEffect(() => {
    const cy = cyRef.current
    if (!cy || cy.elements().length === 0) return
    cy.elements().removeClass('faded is-selected edge-active')
    if (!selectedNodeId) return
    const node = cy.getElementById(selectedNodeId)
    if (node.length === 0) return
    cy.elements().addClass('faded')
    node.removeClass('faded').addClass('is-selected')
    node.connectedEdges().removeClass('faded').addClass('edge-active')
    node.connectedEdges().connectedNodes().removeClass('faded')
  }, [selectedNodeId, focusSpeciesId, mode])

  const zoomBy = (factor: number) => {
    const cy = cyRef.current
    if (!cy) return
    cy.zoom({
      level: cy.zoom() * factor,
      renderedPosition: { x: cy.width() / 2, y: cy.height() / 2 },
    })
  }

  const resetView = () => {
    const cy = cyRef.current
    onSelect(null)
    if (!cy) return
    cy.animate({ fit: { eles: cy.elements(), padding: 48 }, duration: 340 })
  }

  return (
    <div className="card flex h-full min-h-0 flex-col overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/80 px-5 py-4">
        <div className="min-w-0">
          <p className="eyebrow">Interactive network</p>
          <h3 className="mt-1 truncate font-display text-[18px] text-forest">
            Around <span className="italic">{focusLabel}</span>
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-full border border-line bg-cream/50 p-0.5 text-[11.5px]" role="group" aria-label="Graph scope">
            <button
              type="button"
              onClick={() => onModeChange('focus')}
              aria-pressed={mode === 'focus'}
              className={`rounded-full px-3 py-1.5 transition ${
                mode === 'focus' ? 'bg-paper text-forest shadow-sm' : 'text-muted hover:text-forest-soft'
              }`}
            >
              Focus
            </button>
            <button
              type="button"
              onClick={() => onModeChange('all')}
              aria-pressed={mode === 'all'}
              className={`rounded-full px-3 py-1.5 transition ${
                mode === 'all' ? 'bg-paper text-forest shadow-sm' : 'text-muted hover:text-forest-soft'
              }`}
            >
              All records
            </button>
          </div>
          <button type="button" onClick={resetView} className="btn-ghost !px-3 !py-1.5 !text-[11.5px]">
            <ResetIcon className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      <div className="paper-grain relative h-[470px] min-h-0 w-full bg-[#f6f3e7] lg:h-auto lg:flex-1">
        <div
          ref={containerRef}
          className="relative z-0 h-full w-full"
          aria-label="Interactive botanical knowledge graph"
          role="img"
        />

        <div className="pointer-events-none absolute right-3 top-3 z-10 hidden flex-col overflow-hidden rounded-full border border-line bg-paper/90 shadow-sm backdrop-blur sm:flex">
          <button type="button" onClick={() => zoomBy(1.2)} className="pointer-events-auto px-2.5 py-2 text-forest-soft transition hover:bg-cream/70" aria-label="Zoom in">
            <PlusIcon className="h-4 w-4" />
          </button>
          <span className="mx-2 h-px bg-line" />
          <button type="button" onClick={() => zoomBy(0.84)} className="pointer-events-auto px-2.5 py-2 text-forest-soft transition hover:bg-cream/70" aria-label="Zoom out">
            <MinusIcon className="h-4 w-4" />
          </button>
        </div>

        <p className="pointer-events-none absolute bottom-2 right-3 z-10 hidden text-[10px] text-muted lg:block">
          Scroll to zoom · drag to pan
        </p>
      </div>

      <div className="space-y-2 border-t border-line/80 px-5 py-3">
        <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
          {LEGEND.map((item) => (
            <li key={item.type} className="flex items-center gap-1.5 text-[10px] leading-none text-forest-soft">
              <span
                className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full border ${item.swatch} ${item.border ?? ''} ${
                  item.dashed ? 'border-dashed' : ''
                }`}
              />
              {item.label}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-muted">
          <span>
            {counts.species} species · {counts.names} names · {counts.languages} languages · {counts.regions} regions ·{' '}
            {counts.sources} demo sources
          </span>
          <span className="hidden sm:inline">Click any node to inspect it →</span>
        </div>
      </div>
    </div>
  )
}
