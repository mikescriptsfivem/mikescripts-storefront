import { useEffect, useRef } from 'react'
import type { SeasonEffect } from '../../config/seasons'

interface Bit {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  turn: number
  spin: number
  life: number
  color: string
}

const rand = (min: number, max: number) => min + Math.random() * (max - min)

const CLOVER = 'M0 1C-3 -3 -9 -4 -9 -8C-9 -12 -3 -13 0 -9C3 -13 9 -12 9 -8C9 -4 3 -3 0 1Z'
const LEAF = 'M0 -10C6 -5 7 3 0 10C-7 3 -6 -5 0 -10Z'
const HEART = 'M0 -3C-2 -7 -9 -6 -9 0C-9 5 -3 8 0 11C3 8 9 5 9 0C9 -6 2 -7 0 -3Z'

/** Marks the part of a page the effects fall in: from the top of the page to the bottom of this element. */
const AREA = '[data-season-area]'

/** Light particles over the top part of the page. They never catch clicks, and stop while the tab is hidden. */
export default function SeasonEffects({ effect, colors }: { effect: SeasonEffect; colors: string[] }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return
    const heart = new Path2D(HEART)
    const clover = new Path2D(CLOVER)
    const leaf = new Path2D(LEAF)
    const bursts = effect === 'fireworks'
    const rises = effect === 'embers' || effect === 'sparks' || effect === 'hearts'
    let bits: Bit[] = []
    let width = 0
    let height = 0
    let frame = 0
    let last = 0
    let nextBurst = 0

    const color = () => colors[Math.floor(Math.random() * colors.length)] ?? '#fff'
    const born = (anywhere: boolean): Bit => {
      const fast = effect === 'sparks'
      return {
        x: rand(0, width),
        y: anywhere ? rand(0, height) : rises ? height + 20 : -20,
        vx: rand(-14, 14),
        vy: rises ? -rand(fast ? 70 : 22, fast ? 150 : 55) : rand(28, effect === 'confetti' ? 90 : 62),
        size: effect === 'snow' ? rand(1.2, 3.6) : effect === 'hearts' ? rand(0.5, 1.15) : effect === 'clovers' ? rand(0.45, 0.95) : effect === 'leaves' ? rand(0.6, 1.2) : effect === 'petals' ? rand(4, 8) : effect === 'confetti' ? rand(4, 7)  : rand(1.6, 3.6),
        turn: rand(0, 6.28),
        spin: rand(-1.6, 1.6),
        life: 1,
        color: color(),
      }
    }
    const burst = () => {
      const x = rand(width * 0.1, width * 0.9)
      const y = rand(height * 0.08, height * 0.42)
      const tint = color()
      const count = width < 700 ? 30 : 56
      for (let i = 0; i < count; i += 1) {
        const angle = (i / count) * Math.PI * 2
        const speed = rand(90, 170)
        bits.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, size: rand(1.8, 3), turn: 0, spin: 0, life: 1, color: Math.random() < 0.8 ? tint : color() })
      }
    }
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      const area = document.querySelector(AREA)?.getBoundingClientRect()
      width = document.documentElement.clientWidth
      height = Math.round(area ? area.bottom + window.scrollY : 420)
      canvas.style.height = `${height}px`
      canvas.width = width * ratio
      canvas.height = height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      const amount = Math.round(Math.min(60, width / (effect === 'snow' ? 18 : 30)))
      bits = bursts ? [] : Array.from({ length: amount }, () => born(true))
    }
    const paint = (bit: Bit) => {
      context.fillStyle = bit.color
      if (effect === 'snow' || bursts || effect === 'embers' || effect === 'sparks') {
        if (effect !== 'snow') {
          // a short tail behind fireworks, embers and sparks
          const tail = bursts ? 0.09 : 0.16
          context.strokeStyle = bit.color
          context.lineWidth = bit.size
          context.lineCap = 'round'
          context.beginPath()
          context.moveTo(bit.x - bit.vx * tail, bit.y - bit.vy * tail)
          context.lineTo(bit.x, bit.y)
          context.stroke()
          return
        }
        context.beginPath()
        context.arc(bit.x, bit.y, bit.size, 0, 6.29)
        context.fill()
        return
      }
      context.save()
      context.translate(bit.x, bit.y)
      context.rotate(effect === 'hearts' ? Math.sin(bit.turn) * 0.35 : bit.turn)
      if (effect === 'hearts') {
        context.scale(bit.size, bit.size)
        context.fill(heart)
      } else if (effect === 'clovers') {
        context.scale(bit.size, bit.size)
        context.fillRect(-0.9, 0, 1.8, 13)
        for (let i = 0; i < 3; i += 1) {
          context.save()
          context.rotate((i - 1) * 2.094)
          context.fill(clover)
          context.restore()
        }
      } else if (effect === 'leaves') {
        // turning over as it falls
        context.scale(bit.size * (0.35 + 0.65 * Math.abs(Math.cos(bit.turn * 1.4))), bit.size)
        context.fill(leaf)
        context.fillRect(-0.6, 8, 1.2, 6)
      } else if (effect === 'petals') {
        context.beginPath()
        context.ellipse(0, 0, bit.size, bit.size * 0.5, 0, 0, 6.29)
        context.fill()
      } else {
        context.fillRect(-bit.size / 2, -bit.size / 4, bit.size, bit.size / 2)
      }
      context.restore()
    }
    const step = (time: number) => {
      frame = window.requestAnimationFrame(step)
      const dt = Math.min(0.05, (time - last) / 1000)
      last = time
      context.clearRect(0, 0, width, height)
      if (bursts && time > nextBurst) {
        nextBurst = time + rand(600, 1500)
        burst()
      }
      for (let i = bits.length - 1; i >= 0; i -= 1) {
        let bit = bits[i]
        if (!bit) continue
        bit.turn += bit.spin * dt
        bit.x += (bit.vx + (bursts ? 0 : Math.sin(bit.turn + bit.y / 90) * 12)) * dt
        bit.y += bit.vy * dt
        if (bursts) {
          bit.vx *= 1 - 1.3 * dt
          bit.vy = bit.vy * (1 - 1.3 * dt) + 46 * dt
          bit.life -= dt / 1.7
          if (bit.life <= 0) {
            bits.splice(i, 1)
            continue
          }
        } else if (bit.y > height + 24 || bit.y < -24) {
          bit = born(false)
          bits[i] = bit
        }
        const fade = rises ? Math.max(0, Math.min(1, bit.y / (height * 0.7))) : 1
        context.globalAlpha = (bursts ? bit.life : 0.72) * fade
        paint(bit)
      }
      context.globalAlpha = 1
    }
    const start = () => {
      window.cancelAnimationFrame(frame)
      if (document.visibilityState !== 'visible') return
      last = performance.now()
      frame = window.requestAnimationFrame(step)
    }
    resize()
    start()
    // the area grows when the fonts and the sale text arrive
    const watch = new ResizeObserver(() => {
      const area = document.querySelector(AREA)?.getBoundingClientRect()
      if (area && Math.abs(area.bottom + window.scrollY - height) > 4) resize()
    })
    const area = document.querySelector(AREA)
    if (area) watch.observe(area)
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', start)
    return () => {
      window.cancelAnimationFrame(frame)
      watch.disconnect()
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', start)
    }
  }, [effect, colors])
  return <canvas ref={ref} aria-hidden="true" className="season-effects pointer-events-none absolute inset-x-0 top-0 z-40 w-full" />
}
