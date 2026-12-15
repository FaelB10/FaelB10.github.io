import { useEffect, useRef, useState } from 'react'

/** Partie de Pixel Casino en boucle, sans son. Ne démarre pas seule si le système demande moins de mouvement. */
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = ref.current!
    v.muted = true // React ne pose pas toujours l'attribut, exigé pour la lecture automatique
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) v.play().catch(() => {})
  }, [])

  const toggle = () => {
    const v = ref.current!
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-card">
      <video
        ref={ref}
        src="video/pixel-casino.mp4#t=34"
        poster="img/pixel-casino-roulette.webp"
        width={1280}
        height={720}
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label="Partie de Pixel Casino : roulette, machine à sous et blackjack en pixel art"
        className="block aspect-video w-full"
      />
      <figcaption className="flex items-center justify-between gap-4 border-t border-line px-4 py-2 text-[15px]">
        <span className="text-secondary">
          <span className="font-medium text-primary">Pixel Casino</span>, jeu 2D en Java
        </span>
        <button type="button" onClick={toggle} className="-mr-2 h-11 shrink-0 rounded-lg px-2 font-medium">
          {playing ? 'Pause' : 'Lecture'}
        </button>
      </figcaption>
    </figure>
  )
}
