import { useEffect, useRef, useState } from 'react'
import { projects, spinOrder } from './content.js'

export const REELS = 9
const LETTERS = 'ABCDEFGHIKLMNOPRSTUVXY'
const SPIN_MS = 2120
const TICK_MS = 165

const randomLetter = () => LETTERS[Math.floor(Math.random() * LETTERS.length)]

/** Centres a word on the reels. */
const toRow = (word) => {
  const left = Math.floor((REELS - word.length) / 2)
  return (' '.repeat(left) + word).padEnd(REELS, ' ').split('')
}

const start = {
  phase: 'idle', // idle, spin or done
  hit: null, // 'attention' or a project key
  word: toRow('SPIN ME'),
  strips: null, // letters on each reel while it spins
  rolling: false,
  tick: 1, // changes which nodes flicker during a spin
}

export default function useReels() {
  const [state, setState] = useState(start)
  const timers = useRef([])
  const spins = useRef(0)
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
    const word = toRow(hit === 'attention' ? 'ATTENTION' : projects[hit].reelWord)
    const done = { ...start, phase: 'done', hit, word }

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
    patch({ phase: 'spin', strips, rolling: false })
    later(50, { rolling: true })
    for (let t = 1; t < 12; t++) later(50 + t * TICK_MS, { tick: t + 1 })
    timers.current.push(
      setTimeout(() => {
        busy.current = false
        setState(done)
      }, SPIN_MS),
    )
  }

  const spin = () => {
    if (busy.current) return
    land(spinOrder[spins.current % spinOrder.length])
    spins.current += 1
  }

  return { state, spin, land }
}
