import { useRef } from 'react'
import { projects, type Project } from '../data'
import { Reveal, SectionHead, SpotlightCard } from './ui'

const linkCls =
  'font-cond text-sm font-semibold uppercase tracking-[0.12em] text-green underline-offset-4 hover:underline'

function Media({ p }: { p: Project }) {
  const video = useRef<HTMLVideoElement>(null)
  const m = p.media
  const frame = 'block aspect-[16/10] w-full overflow-hidden bg-navy'

  if (m.kind === 'video') {
    // Sur ordinateur, l'aperçu part au survol (sans son) ; les contrôles restent pour le toucher et le clavier.
    const hover = () => matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches
    return (
      <div
        className={frame}
        onMouseEnter={() => hover() && video.current?.play().catch(() => {})}
        onMouseLeave={() => hover() && video.current?.pause()}
      >
        <video
          ref={video}
          src={m.src}
          poster={m.poster}
          width={m.w}
          height={m.h}
          controls
          muted
          loop
          playsInline
          preload="none"
          aria-label={m.label}
          className="h-full w-full object-cover"
        />
      </div>
    )
  }
  const img = (
    <img
      src={m.src}
      width={m.w}
      height={m.h}
      loading="lazy"
      alt={m.alt}
      className={`h-full w-full ${m.w / m.h > 2 ? 'object-contain' : 'object-cover object-top'} transition-transform duration-500 group-hover:scale-[1.03]`}
    />
  )
  return (
    <a
      className={frame}
      href={m.href ?? m.src}
      target="_blank"
      rel="noopener"
      aria-label={m.href ? `Jouer à la démo de ${p.name}` : undefined}
    >
      {img}
    </a>
  )
}

function Card({ p }: { p: Project }) {
  return (
    <SpotlightCard className="flex h-full flex-col">
      <Media p={p} />
      <div className="relative flex flex-1 flex-col gap-3 p-6">
        <div className="font-cond text-xs font-semibold uppercase tracking-[0.2em] text-green">{p.category}</div>
        <h3 className="font-display text-3xl uppercase tracking-wide">{p.name}</h3>
        <div className="font-cond text-sm tracking-wide text-mid">{p.stack}</div>
        <p className="text-[0.95rem] leading-relaxed text-grey">
          {p.detail} {p.highlight && <strong className="font-semibold text-paper">{p.highlight}</strong>}
        </p>
        <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-2">
          {p.demo && (
            <a className={linkCls} href={p.demo} target="_blank" rel="noopener">
              Jouer à la démo →
            </a>
          )}
          <a
            className={linkCls}
            href={`https://github.com/FaelB10/${p.repo}`}
            target="_blank"
            rel="noopener"
            aria-label={`Voir le code de ${p.name}`}
          >
            Voir le code →
          </a>
        </div>
        {p.note && <p className="text-xs italic text-grey">{p.note}</p>}
      </div>
    </SpotlightCard>
  )
}

export default function Projects() {
  return (
    <section id="projets" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 md:py-32">
      <SectionHead label="Projets Epitech" first="Mes" second="projets" />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={(i % 2) * 0.08} className="h-full">
            <Card p={p} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
