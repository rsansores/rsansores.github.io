import { burn, spark, type Spark } from './sparks'

/** The closing scene: scrolling opens the crate, and the elephant comes out. */
type P3 = [number, number, number]
const clamp = (v: number) => Math.max(0, Math.min(1, v))
/** How far `p` is between `a` and `b`, eased at both ends. */
const part = (p: number, a: number, b: number) => { const k = clamp((p - a) / (b - a)); return k * k * (3 - 2 * k) }
/** The same, going a little too far and coming back. */
const spring = (p: number, a: number, b: number) => { const k = clamp((p - a) / (b - a)) - 1; return 1 + 2.4 * k ** 3 + 1.4 * k ** 2 }

/**
 * The crate as the logo draws it, in depth: `a` runs along its left edge, `b`
 * along its right one, `z` up. The lid turns on the far left edge (a = 1).
 */
const eye: P3 = [-0.606, -0.606, 0.514]
const flat = ([a, b, z]: P3) => [186 + 176 * (b - a), 232 - 90.5 * (a + b) - 213 * z]
const thick = 0.1

function lid(turn: number) {
  const c = Math.cos(turn), s = Math.sin(turn)
  /** A point of the lid: `u` away from its hinge, `t` through its thickness. */
  const at = (u: number, b: number, t: number): P3 => [1 - u * c + t * s, b, u * s + t * c]
  const path = (ps: P3[]) => 'M' + ps.map((p) => flat(p).map((v) => v.toFixed(1)).join()).join('L') + 'Z'
  const seen = (n: P3) => n[0] * eye[0] + n[1] * eye[1] + n[2] * eye[2] > 0.001
  const face = (n: P3, ps: P3[]) => seen(n) ? path(ps) : ''
  const top = seen([s, 0, c]), t = top ? thick : 0
  const quad = (u0: number, u1: number, b0: number, b1: number) => path([at(u0, b0, t), at(u1, b0, t), at(u1, b1, t), at(u0, b1, t)])
  return {
    sides: face([-c, 0, s], [at(1, 0, 0), at(1, 1, 0), at(1, 1, thick), at(1, 0, thick)])
      + face([0, -1, 0], [at(0, 0, 0), at(1, 0, 0), at(1, 0, thick), at(0, 0, thick)])
      + face([c, 0, -s], [at(0, 0, 0), at(0, 1, 0), at(0, 1, thick), at(0, 0, thick)]),
    top: quad(0, 1, 0, 1),
    planks: Math.abs(c * eye[2] + s * eye[0]) < 0.2 ? '' : [0.31, 0.62].map((b) => quad(0.1, 0.9, b, b + 0.05)).join(''),
  }
}

export function unbox(section: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  section.classList.add('live')
  const $ = <T extends Element>(s: string) => section.querySelector<T & HTMLElement>(s)!
  const stage = $('.unbox'), scene = $<SVGElement>('.scene'), text = $('.bow'), canvas = $<HTMLCanvasElement>('canvas'), ctx = canvas.getContext('2d')!
  const cover = $('.cover'), [sides, top, planks] = [...cover.children]
  const elephant = $('.out .mc-elephant'), rim = $('.rim'), glow = $('.glow'), beam = $('.beam'), box = $('.box'), crabs = [...section.querySelectorAll<SVGElement>('.crab')]
  let p = -1, bits: Spark[] = [], last = 0, raf = 0, visible = false, owed = 0, off = false

  const place = (now: number) => {
    const ajar = part(p, 0.14, 0.44), away = clamp((p - 0.44) / 0.24), rise = spring(p, 0.48, 0.74), end = part(p, 0.6, 0.86)
    // Something inside wants to get out.
    const fret = part(p, 0.02, 0.16) * (1 - part(p, 0.42, 0.5))
    scene.style.transform = `translateY(${(1 - end) * 17}svh) scale(${1.28 - end * 0.28})`
    box.setAttribute('transform', `rotate(${Math.sin(now / 38) * fret * 1.5} 186 384) translate(0 ${-Math.abs(Math.sin(now / 95)) * fret * 5})`)
    const l = lid(ajar * 0.95 + away * 4.4)
    sides.setAttribute('d', l.sides); top.setAttribute('d', l.top); planks.setAttribute('d', l.planks)
    cover.setAttribute('transform', `translate(${-430 * away} ${-1050 * away + 520 * away * away}) rotate(${-50 * away} 186 100)`)
    cover.style.opacity = away === 1 ? '0' : '1'
    elephant.style.transform = `translateY(${(1 - rise) * 200}px) rotate(${Math.sin(rise * 3.1) * -4}deg)`
    rim.style.opacity = String(1 - part(rise, 0.45, 0.75))
    glow.style.opacity = String(ajar * (1 - end * 0.55))
    beam.style.opacity = String(ajar * (0.85 - end * 0.5) * (0.9 + 0.1 * Math.sin(now / 130)))
    crabs.forEach((c, i) => {
      const k = part(p, 0.7 + i * 0.05, 0.92 + i * 0.05), side = i ? 1 : -1
      c.style.transform = `translate(${side * (1 - k) * 420}px, ${-Math.abs(Math.sin(k * 19)) * 16 * (1 - k)}px) rotate(${Math.sin(k * 19) * 9 * (1 - k)}deg)`
      c.style.opacity = String(clamp(k * 6))
    })
    const say = part(p, 0.74, 0.92)
    text.style.opacity = String(say); text.style.transform = `translateY(${(1 - say) * 40}px)`; text.style.pointerEvents = say < 0.5 ? 'none' : ''
    return { ajar, away }
  }

  const frame = (now: number) => {
    raf = 0
    const dt = Math.min(0.04, (now - last) / 1000)
    last = now
    const r = section.getBoundingClientRect(), goal = clamp((stage.getBoundingClientRect().top - r.top) / (r.height - stage.offsetHeight))
    p = p < 0 ? goal : p + (goal - p) * Math.min(1, dt * 9)
    const { ajar, away } = place(now)
    if (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight) { canvas.width = canvas.clientWidth; canvas.height = canvas.clientHeight }
    const s = canvas.getBoundingClientRect(), g = glow.getBoundingClientRect(), x = g.left - s.left + g.width / 2, y = g.top - s.top + g.height / 2
    // A trickle through the crack, a burst when the lid goes, embers after.
    if (away > 0 && !off) bits.push(...Array.from({ length: innerWidth < 760 ? 90 : 170 }, () => spark(x, y, canvas.height * 1.25, 2.3)))
    off = away > 0
    owed += dt * (off ? 14 : ajar * 70)
    for (; owed >= 1; owed--) bits.push(spark(x + (Math.random() - 0.5) * g.width * 0.6, y, canvas.height * (off ? 0.8 : 0.6), off ? 1.5 : 1.1))
    bits = burn(ctx, bits, dt, now)
    if (visible) raf = requestAnimationFrame(frame)
  }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame) } }).observe(section)
  p = 0; place(0); p = -1
}
