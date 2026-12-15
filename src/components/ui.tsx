import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react'
import { animate, motion, useInView, useMotionValue, useSpring, useReducedMotion } from 'motion/react'

/** Titre lettre par lettre (inspiré de SplitText, React Bits). Le texte reste lisible par les lecteurs d'écran. */
export function SplitText({ text, delay = 0, className = '' }: { text: string; delay?: number; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {[...text].map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block"
          initial={{ y: '0.6em', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: delay + i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {ch === ' ' ? ' ' : ch}
        </motion.span>
      ))}
    </span>
  )
}

/** Apparition douce à l'entrée dans l'écran. */
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/** Compteur qui monte jusqu'à sa valeur quand il devient visible. */
export function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? to : 0)
  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(0, to, { duration: 1.2, ease: 'easeOut', onUpdate: v => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, to, reduce])
  return <span ref={ref}>{n}{suffix}</span>
}

/** Carte avec halo vert qui suit la souris (inspiré de SpotlightCard, React Bits). */
export function SpotlightCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const onMove = (e: MouseEvent) => {
    const r = ref.current!.getBoundingClientRect()
    ref.current!.style.setProperty('--x', `${e.clientX - r.left}px`)
    ref.current!.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`group relative overflow-hidden rounded-2xl border border-green/15 bg-card/60 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-green/40 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: 'radial-gradient(420px circle at var(--x) var(--y), rgb(0 230 118 / 0.12), transparent 60%)' }}
      />
      {children}
    </div>
  )
}

/** Bouton attiré par la souris (bouton magnétique, 21st.dev). */
export function Magnetic({ children }: { children: ReactNode }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 15 })
  const sy = useSpring(y, { stiffness: 200, damping: 15 })
  const reduce = useReducedMotion()
  return (
    <motion.div
      className="inline-block"
      style={{ x: sx, y: sy }}
      onMouseMove={e => {
        if (reduce) return
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * 0.3)
        y.set((e.clientY - r.top - r.height / 2) * 0.3)
      }}
      onMouseLeave={() => { x.set(0); y.set(0) }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHead({ label, first, second }: { label: string; first: string; second: string }) {
  return (
    <Reveal className="mb-12">
      <div className="label mb-4">{label}</div>
      <h2 className="section-title">
        {first} <span className="text-green">{second}</span>
      </h2>
    </Reveal>
  )
}

const btnBase =
  'inline-flex items-center gap-2 rounded-full px-6 py-3 font-cond text-sm font-semibold uppercase tracking-[0.15em] transition-colors'
export const btnSolid = `${btnBase} bg-green text-ink hover:bg-paper`
export const btnGhost = `${btnBase} border border-paper/25 text-paper hover:border-green hover:text-green`
