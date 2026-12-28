import layout from './networkLayout.json'
import { outputs, projects, skills } from './content.js'

const RADIUS = 4.4
const INPUT = 0
const OUTPUT = 1

/** Repeatable noise from 0 to 1, so the same moment always lights the same nodes. */
const noise = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

const dot = ([x, y]) =>
  `M${x - RADIUS} ${y}a${RADIUS} ${RADIUS} 0 1 0 ${RADIUS * 2} 0a${RADIUS} ${RADIUS} 0 1 0 ${-RADIUS * 2} 0`

/** Decides which nodes are lit for the current state of the reels. */
export function activation({ phase, hit, tick }) {
  const spinning = phase === 'spin'
  const attention = phase === 'done' && hit === 'attention'
  const project = phase === 'done' && !attention ? projects[hit] : null
  const target = project ? outputs.indexOf(hit) : -1
  const used = project ? project.uses.map((name) => skills.indexOf(name)) : []

  const input = (i) => {
    if (attention) return true
    return project ? used.includes(i) : spinning && noise(i + tick * 31) < 0.4
  }
  const output = (i) => {
    if (attention) return true
    return project ? i === target : spinning && noise(i + 50 + tick * 37) < 0.25
  }
  const node = (side, layer, i, count, layers) => {
    if (side === INPUT && layer === 0) return input(i)
    if (side === OUTPUT && layer === layers - 1) return output(i)
    if (attention) return true
    const key = side * 100 + layer * 30 + i
    if (!project) return noise(key + tick * 17) < (spinning ? 0.3 : 0.2)

    const last = count - 1
    // On the way out, light the nodes that lead towards the project.
    if (side === OUTPUT) {
      return Math.abs(i / last - target / (outputs.length - 1)) < (layer === 1 ? 0.34 : 0.2)
    }
    // On the way in, light the nodes level with the skills it uses.
    const level = used.some((u) => Math.round((u / (skills.length - 1)) * last) === i)
    return level || noise(key + 900 + target * 53) < 0.14
  }
  return { input, output, node }
}

/**
 * Turns one side of the network into SVG paths. The layer that touches the
 * reels is a row of ports: lines end there but no node is drawn.
 */
function sidePaths(layers, side, node, maxSlope) {
  const port = side === INPUT ? layers.length - 1 : 0
  const isLit = (l, i) => l === port || node(side, l, i, layers[l].length, layers.length)
  const paths = { edges: '', lit: '', nodes: '', litNodes: '' }

  layers.forEach((layer, l) => {
    const next = layers[l + 1]
    layer.forEach((from, i) => {
      if (l !== port) paths[isLit(l, i) ? 'litNodes' : 'nodes'] += dot(from)
      next?.forEach((to, j) => {
        const slope = Math.abs(i / (layer.length - 1) - j / (next.length - 1))
        if (slope > maxSlope) return
        const line = `M${from[0]} ${from[1]}L${to[0]} ${to[1]}`
        paths.edges += line
        if (isLit(l, i) && isLit(l + 1, j)) paths.lit += line
      })
    })
  })
  return paths
}

export function networkPaths(node) {
  const wideIn = sidePaths(layout.wide[INPUT], INPUT, node, 0.2)
  const wideOut = sidePaths(layout.wide[OUTPUT], OUTPUT, node, 0.2)
  const wide = Object.fromEntries(Object.keys(wideIn).map((k) => [k, wideIn[k] + wideOut[k]]))
  return {
    wide,
    narrowIn: sidePaths(layout.narrow[INPUT], INPUT, node, 0.14),
    narrowOut: sidePaths(layout.narrow[OUTPUT], OUTPUT, node, 0.17),
  }
}

/** Where the labels sit beside the wide network, as percentages. */
const WIDTH = 1280
const HEIGHT = 480
const percent = (n) => `${n.toFixed(2)}%`

export const inputLabels = layout.wide[INPUT][0].map(([x, y]) => ({
  right: percent(100 - ((x - 13) / WIDTH) * 100),
  top: percent((y / HEIGHT) * 100),
}))
export const outputLabels = layout.wide[OUTPUT][3].map(([x, y]) => ({
  left: percent(((x + 4) / WIDTH) * 100),
  top: percent((y / HEIGHT) * 100),
}))

/** The phone layout runs from top to bottom, so its input labels stand above the nodes. */
export const PHONE_IN = { width: 360, height: 124 }
export const PHONE_OUT = { width: 360, height: 148 }
export const phoneInputLabels = layout.narrow[INPUT][0].map(([x, y]) => ({
  left: percent((x / PHONE_IN.width) * 100),
  top: percent((y / PHONE_IN.height) * 100),
}))
