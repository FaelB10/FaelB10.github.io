import { useRef } from 'react'
import { projects, type Project } from '../data'

function Video({ p }: { p: Project }) {
  const ref = useRef<HTMLVideoElement>(null)
  if (p.media.kind !== 'video') return null
  const m = p.media
  // Sur ordinateur, l'aperçu part au survol ; les contrôles restent pour le toucher et le clavier.
  const canHover = () => matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches
  return (
    <video
      ref={ref}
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
      onMouseEnter={() => canHover() && ref.current?.play().catch(() => {})}
      onMouseLeave={() => canHover() && ref.current?.pause()}
      className="block h-auto w-full rounded-xl border border-line bg-card"
    />
  )
}

function Text({ p }: { p: Project }) {
  return (
    <>
      <p className="leading-6 text-secondary">
        {p.detail} {p.highlight && <span className="text-primary">{p.highlight}</span>}
      </p>
      <p className="mt-4 text-[15px]">{p.stack}</p>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
        {p.demo && <a className="link" href={p.demo} target="_blank" rel="noopener">Jouer à la démo</a>}
        <a className="link" href={`https://github.com/FaelB10/${p.repo}`} target="_blank" rel="noopener" aria-label={`Voir le code de ${p.name}`}>
          Voir le code
        </a>
      </div>
      {p.note && <p className="mt-3 text-sm text-muted">{p.note}</p>}
    </>
  )
}

export default function Projects() {
  return (
    <section id="projets" className="section">
      <div className="wrap">
        <h2 className="title">Mes projets</h2>

        {/* Les projets filmés d'abord, en grand */}
        <div className="mt-12 space-y-16 md:space-y-24">
          {projects.filter(p => p.media.kind === 'video').map(p => (
            <article key={p.name} className="grid items-center gap-6 lg:grid-cols-[7fr_5fr] lg:gap-12">
              <Video p={p} />
              <div>
                <h3 className="text-[32px] font-medium leading-9">{p.name}</h3>
                <p className="mb-4 mt-1 text-muted">{p.category}</p>
                <Text p={p} />
              </div>
            </article>
          ))}
        </div>

        <ul className="mt-16 border-b border-line md:mt-24">
          {projects.map(p => {
            const m = p.media
            if (m.kind !== 'image') return null
            return (
              <li key={p.name} className="grid gap-4 border-t border-line py-8 md:grid-cols-[240px_1fr] md:gap-8 lg:grid-cols-[240px_220px_1fr]">
                <a
                  href={m.href ?? m.src}
                  target="_blank"
                  rel="noopener"
                  aria-label={m.href ? `Jouer à la démo de ${p.name}` : `Agrandir l'image de ${p.name}`}
                  className="block self-start overflow-hidden rounded-xl border border-line bg-card md:row-span-2 lg:row-span-1"
                >
                  <img
                    src={m.src}
                    width={m.w}
                    height={m.h}
                    loading="lazy"
                    alt={m.alt}
                    className={`aspect-[16/10] w-full ${m.w / m.h > 2 ? 'bg-white object-contain' : 'object-cover object-top'}`}
                  />
                </a>
                <div>
                  <h3 className="text-2xl font-medium">{p.name}</h3>
                  <p className="mt-1 text-[15px] text-muted">{p.category}</p>
                </div>
                <div className="max-w-xl"><Text p={p} /></div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
