import { useEffect, useRef, useState } from 'react'
import { outputs, projects } from './content.js'

export const REELS = 9
const LETTERS = 'ABCDEFGHIKLMNOPRSTUVXY'
const TICK_MS = 165

/** Milliseconds: when each reel stops, and how long the word stays before the next one. */
const SLOW = { first: 900, step: 135, letters: 9, total: 2120, hold: 0 }
const FAST = { first: 280, step: 25, letters: 4, total: 560, hold: 480 }

const randomLetter = () => LETTERS[Math.floor(Math.random() * LETTERS.length)]

/** Puts a word in the middle of the reels. */
const toRow = (word) => {
  const left = Math.floor((REELS - word.length) / 2)
  return (' '.repeat(left) + word).padEnd(REELS, ' ').split('')
}

/** A word with an even number of letters sits half a reel to the left, so the reels move to centre it. */
const needsShift = (word) => word.length % 2 === 0

const start = {
  phase: 'idle', // idle, spin or done
  hit: null, // 'attention' or a project key
  word: toRow('SPIN ME'),
  shifted: false,
  strips: null, // letters on each reel while it spins
  rolling: false,
  pace: SLOW,
  touring: false, // true while a spin passes through the projects
  tick: 1, // changes which nodes flicker during a spin
}

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** The state of the reels once they have stopped on 'attention' or a project. */
const landed = (hit) => {
  const text = hit === 'attention' ? 'ATTENTION' : projects[hit].reelWord
  return { ...start, phase: 'done', hit, word: toRow(text), shifted: needsShift(text) }
}

export default function useReels() {
  const [state, setState] = useState(start)
  const timers = useRef([])
  const spinning = useRef(false)

  const stop = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    spinning.current = false
  }
  useEffect(() => stop, [])

  /** Rolls to each stop in turn and stays on the last one. */
  const roll = (stops) => {
    stop()
    if (reducedMotion()) {
      setState(landed(stops.at(-1)))
      return
    }

    const at = (ms, change) => timers.current.push(setTimeout(change, ms))
    const patch = (change) => setState((s) => ({ ...s, ...change }))
    spinning.current = true
    let time = 0
    let from = state.word

    stops.forEach((hit, n) => {
      const last = n === stops.length - 1
      const pace = last ? SLOW : FAST
      const end = landed(hit)
      const strips = end.word.map((letter, i) => [
        from[i],
        ...Array.from({ length: pace.letters + i * 2 }, randomLetter),
        letter,
      ])
      const { shifted } = end
      const touring = stops.length > 1

      at(time, () => patch({ phase: 'spin', hit: null, strips, shifted, pace, touring, rolling: false }))
      at(time + 50, () => patch({ rolling: true }))
      for (let t = 1; t * TICK_MS < pace.total - 50; t++) {
        at(time + 50 + t * TICK_MS, () => patch({ tick: n * 12 + t + 1 }))
      }
      at(time + pace.total, () => {
        if (last) spinning.current = false
        setState({ ...end, touring: touring && !last })
      })
      time += pace.total + pace.hold
      from = end.word
    })
  }

  /** Spin passes through every project and always finishes on ATTENTION. */
  const spin = () => {
    if (!spinning.current) roll([...outputs, 'attention'])
  }
  const land = (hit) => roll([hit])

  return { state, spin, land }
}
