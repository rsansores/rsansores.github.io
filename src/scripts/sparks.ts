/** Four-pointed sparks, thrown up and pulled back down. */
const colors = ['#ffc53d', '#fff4d6', '#ff7d5c', '#8cc4ee']
export interface Spark { x: number; y: number; vx: number; vy: number; r: number; c: string; s: number; age: number; life: number }

export function spark(x: number, y: number, speed: number, spread: number): Spark {
  const a = -Math.PI / 2 + (Math.random() - 0.5) * spread, v = speed * (0.35 + Math.random() * 0.8)
  return { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 4 + Math.random() * 11, c: colors[(Math.random() * colors.length) | 0], s: Math.random() * 6, age: 0, life: 1.1 + Math.random() * 0.9 }
}

/** Moves and draws them all, and returns the ones still alight. */
export function burn(ctx: CanvasRenderingContext2D, bits: Spark[], dt: number, now: number) {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  return bits.filter((b) => {
    b.age += dt / b.life
    if (b.age >= 1) return false
    b.vy += 620 * dt; b.vx *= 0.985; b.x += b.vx * dt; b.y += b.vy * dt
    const { x, y } = b, r = b.r * (1 - b.age) * (0.7 + 0.3 * Math.sin(now / 60 + b.s)), k = r * 0.16
    ctx.fillStyle = b.c
    ctx.beginPath()
    ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x + k, y - k, x + r, y); ctx.quadraticCurveTo(x + k, y + k, x, y + r)
    ctx.quadraticCurveTo(x - k, y + k, x - r, y); ctx.quadraticCurveTo(x - k, y - k, x, y - r)
    ctx.fill()
    return true
  })
}
