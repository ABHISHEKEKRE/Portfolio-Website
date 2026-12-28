import { useEffect, useRef, useState } from 'react'
import { outputs, projects } from './content.js'

export const REELS = 9
const LETTERS = 'ABCDEFGHIKLMNOPRSTUVXY'
/** What each press of Spin stops on, in order, then round again. */
const SPIN_ORDER = [...outputs, 'attention']
const SPIN_MS = 2120
const TICK_MS = 165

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
  tick: 1, // changes which nodes flicker during a spin
}

export default function useReels() {
  const [state, setState] = useState(start)
  const timers = useRef([])
  const busy = useRef(false)

  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout)
      busy.current = false
    },
    [],
  )

  const land = (hit) => {
    if (busy.current) return
    const text = hit === 'attention' ? 'ATTENTION' : projects[hit].reelWord
    const word = toRow(text)
    const shifted = needsShift(text)
    const done = { ...start, phase: 'done', hit, word, shifted }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setState(done)
      return
    }

    const strips = word.map((letter, i) => [
      state.word[i],
      ...Array.from({ length: 9 + i * 2 }, randomLetter),
      letter,
    ])
    const patch = (change) => setState((s) => ({ ...s, ...change }))
    const later = (ms, change) => timers.current.push(setTimeout(() => patch(change), ms))

    busy.current = true
    timers.current = []
    patch({ phase: 'spin', strips, shifted, rolling: false })
    later(50, { rolling: true })
    for (let t = 1; t < 12; t++) later(50 + t * TICK_MS, { tick: t + 1 })
    timers.current.push(
      setTimeout(() => {
        busy.current = false
        setState(done)
      }, SPIN_MS),
    )
  }

  /** One press, one stop: the project after the one on show, then ATTENTION, then round again. */
  const spin = () => land(SPIN_ORDER[(SPIN_ORDER.indexOf(state.hit) + 1) % SPIN_ORDER.length])

  return { state, spin, land }
}
