import { burn, spark } from './sparks'

/** The vanishing act: every extra service flies into the crate. */
export function trick(rig: HTMLElement) {
  const cases = [...rig.querySelectorAll<HTMLElement>('.cases li')]
  const crate = rig.querySelector<HTMLElement>('.crate-box')!
  const button = rig.querySelector<HTMLButtonElement>('button')!
  const count = rig.querySelector<HTMLElement>('.count b')!
  const rest = rig.querySelector<HTMLElement>('.count span')!
  const canvas = rig.querySelector('canvas')!
  const before = { rest: rest.textContent!, button: button.textContent! }
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const wait = (ms: number) => new Promise((r) => setTimeout(r, still ? 0 : ms))
  let gone = false, busy = false
  const wheel = (el: HTMLElement, frames: Keyframe[], o: KeyframeAnimationOptions) => el.animate(frames, still ? { ...o, duration: 1, delay: 0 } : o)

  function sparks() {
    if (still) return
    const ctx = canvas.getContext('2d')!
    const box = rig.getBoundingClientRect(), c = crate.getBoundingClientRect()
    canvas.width = box.width; canvas.height = box.height
    const x0 = c.left - box.left + c.width / 2, y0 = c.top - box.top + c.height * 0.3
    let bits = Array.from({ length: 110 }, () => spark(x0, y0, 700, 2.7)), last = performance.now()
    const step = (now: number) => {
      bits = burn(ctx, bits, Math.min(0.04, (now - last) / 1000), now)
      last = now
      if (bits.length) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }

  async function vanish() {
    crate.classList.add('open')
    await wait(380)
    const mouth = crate.getBoundingClientRect()
    const flights = cases.map(async (el, i) => {
      const r = el.getBoundingClientRect()
      const dx = mouth.left + mouth.width / 2 - (r.left + r.width / 2), dy = mouth.top + mouth.height * 0.34 - (r.top + r.height / 2)
      const spin = dx > 0 ? 1 : -1
      const a = wheel(el, [
        { transform: 'translate(0,0) rotate(var(--r)) scale(1)', opacity: 1, easing: 'cubic-bezier(.3,0,.6,1)' },
        { transform: `translate(${dx * 0.45}px,${-70 - Math.random() * 40}px) rotate(${spin * 60}deg) scale(.95)`, opacity: 1, offset: 0.45, easing: 'cubic-bezier(.5,0,.9,.6)' },
        { transform: `translate(${dx}px,${dy}px) rotate(${spin * 300}deg) scale(.16)`, opacity: 1, offset: 0.97 },
        { transform: `translate(${dx}px,${dy + 20}px) rotate(${spin * 300}deg) scale(.1)`, opacity: 0 },
      ], { duration: 820, delay: i * 150, fill: 'forwards' })
      await a.finished
      count.textContent = String(Number(count.textContent) - 1)
      wheel(crate, [{ transform: 'none' }, { transform: 'scale(1.05,.93)' }, { transform: 'none' }], { duration: 190 })
    })
    await Promise.all(flights)
    crate.classList.remove('open')
    await wait(230)
    wheel(crate, [0, -4, 4, -3, 2, 0].map((d) => ({ transform: `rotate(${d}deg)` })), { duration: 460 })
    await wait(420)
    sparks()
    crate.classList.add('done')
    rest.textContent = 'extra services. Just libraries inside your app.'
    button.textContent = 'Bring them back'
  }

  async function restore() {
    crate.classList.remove('done')
    crate.classList.add('open')
    await wait(260)
    await Promise.all(cases.map((el, i) => {
      const [a] = el.getAnimations()
      if (!a) return
      a.effect!.updateTiming({ delay: 0, endDelay: i * 60 })
      a.reverse()
      return a.finished.then(() => a.cancel())
    }))
    count.textContent = String(cases.length)
    rest.textContent = before.rest
    button.textContent = before.button
    crate.classList.remove('open')
  }

  button.addEventListener('click', async () => {
    if (busy) return
    busy = true
    await (gone ? restore() : vanish())
    gone = !gone
    busy = false
  })
}
