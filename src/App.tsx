import { useRef, type FormEvent } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import Aurora from './components/Aurora'
import Nav from './components/Nav'
import Projects from './components/Projects'
import { CountUp, Magnetic, Reveal, SectionHead, SplitText, btnGhost, btnSolid } from './components/ui'
import { CV, EMAIL, GITHUB, languages, profileTags, skillGroups, softSkills, stats, timeline } from './data'

function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <Aurora />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
      <div className="relative mx-auto w-full max-w-6xl px-5 pb-20 pt-32">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="label mb-6 !text-grey"
        >
          Epitech Nice — Bachelor Informatique — 2ème année
        </motion.p>
        {/* padding-top : le tréma du Ë dépasse de l'interligne serré, il ne doit pas toucher la ligne du dessus */}
        <h1 className="font-display text-[clamp(4rem,13vw,10.5rem)] uppercase leading-[0.88] tracking-[-0.02em] pt-[0.22em]">
          <SplitText text="Faël" className="block" />{' '}
          <SplitText text="Baadi" delay={0.2} className="block text-green" />
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <p className="mt-6 font-cond text-xl font-semibold uppercase tracking-[0.3em] text-mid md:text-2xl">
            Développeur Full-Stack
          </p>
          <p className="mt-6 inline-flex items-center gap-3 rounded-full border border-green/30 bg-green/5 px-4 py-2 text-sm text-paper">
            <span className="pulse-dot size-2 rounded-full bg-green" />
            Cherche un stage en développement à partir d'avril 2027
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={CV} target="_blank" className={btnSolid}>Télécharger mon CV</a>
            <a href="#contact" className={btnGhost}>Me contacter</a>
          </div>
        </motion.div>
      </div>
      <div className="absolute bottom-6 right-5 hidden font-cond text-xs uppercase tracking-[0.25em] text-grey md:block">
        Mis à jour — Décembre 2026
      </div>
    </section>
  )
}

function Profile() {
  return (
    <section id="profil" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 md:py-32">
      <div className="grid items-start gap-12 md:grid-cols-[minmax(0,340px)_1fr]">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-green/15 bg-card/60">
            <img
              src="img/fael.webp"
              width={479}
              height={689}
              alt="Faël Baadi"
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <div className="p-6">
              <div className="font-display text-3xl uppercase">
                Faël <span className="text-green">Baadi</span>
              </div>
              <div className="mt-1 font-cond text-sm uppercase tracking-[0.15em] text-grey">
                Full-Stack Dev — Epitech Nice
              </div>
              <dl className="mt-6 grid grid-cols-3 gap-2 border-y border-paper/10 py-5 text-center">
                {stats.map(s => (
                  <div key={s.label}>
                    <dd className="font-display text-3xl text-green"><CountUp to={s.value} suffix={s.suffix} /></dd>
                    <dt className="mt-1 font-cond text-xs uppercase tracking-[0.2em] text-grey">{s.label}</dt>
                  </div>
                ))}
              </dl>
              <ul className="mt-4 space-y-2">
                {languages.map(l => (
                  <li key={l.name} className="flex justify-between text-sm">
                    <span>{l.name}</span>
                    <span className="text-grey">{l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHead label="Mon profil" first="Qui" second="suis-je ?" />
          <Reveal>
            <p className="max-w-2xl text-lg leading-relaxed text-mid">
              Étudiant en <strong className="text-paper">2ème année de Bachelor Informatique</strong> à{' '}
              <strong className="text-paper">Epitech Nice</strong>, je développe des applications full-stack en équipe,
              du front-end au déploiement : React et Next.js côté interface, Node.js et PostgreSQL côté serveur, Docker et
              CI/CD pour livrer.
            </p>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mid">
              Sérieux et à l'aise en équipe, habitué aux sprints Agile, je recherche un stage en développement à partir
              d'<strong className="text-paper">avril 2027</strong>.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mt-8 flex flex-wrap gap-2">
              {profileTags.map(t => (
                <li key={t} className="rounded-full border border-green/25 px-3 py-1 font-cond text-sm tracking-wide text-green">
                  {t}
                </li>
              ))}
            </ul>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {softSkills.map(s => (
                <li key={s} className="flex items-center gap-3 rounded-xl border border-paper/10 px-4 py-3 text-sm">
                  <span className="size-1.5 rounded-full bg-green" />
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  const all = skillGroups.flatMap(g => g.items)
  return (
    <section id="competences" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead label="Ce que je sais faire" first="Mes" second="compétences" />
      </div>
      {/* Bandeau défilant (inspiré de LogoLoop, React Bits) : la liste est doublée pour boucler sans saut */}
      <div className="marquee mb-14 overflow-hidden border-y border-green/10 py-5 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]" aria-hidden="true">
        <div className="marquee-track flex w-max gap-10">
          {[...all, ...all].map((s, i) => (
            <span key={i} className="flex items-center gap-10 font-display text-3xl uppercase text-paper/80">
              {s}
              <span className="text-green">✦</span>
            </span>
          ))}
        </div>
      </div>
      <div className="mx-auto grid max-w-6xl gap-4 px-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title} delay={(i % 3) * 0.06}>
            <div className="h-full rounded-2xl border border-paper/10 bg-navy/60 p-5">
              <h3 className="font-cond text-sm font-semibold uppercase tracking-[0.2em] text-green">{g.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map(s => (
                  <li key={s} className="rounded-md bg-paper/5 px-2.5 py-1 text-sm text-mid">{s}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Timeline() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <section id="parcours" className="relative mx-auto max-w-4xl scroll-mt-24 px-5 py-24 md:py-32">
      <SectionHead label="Historique" first="Mon" second="parcours" />
      <div ref={ref} className="relative">
        {/* Ligne qui se dessine au défilement */}
        <div aria-hidden="true" className="absolute bottom-0 left-[1.4rem] top-0 w-px bg-paper/10" />
        <motion.div
          aria-hidden="true"
          style={{ scaleY }}
          className="absolute bottom-0 left-[1.4rem] top-0 w-px origin-top bg-green"
        />
        <ol className="space-y-10 pl-16">
        {timeline.map(s => (
          <li key={s.title} className="relative">
            <span
              className={`absolute -left-16 top-0 grid size-11 place-items-center rounded-full border font-cond text-xs font-semibold ${
                s.current ? 'border-green bg-green text-ink' : 'border-green/40 bg-ink text-green'
              }`}
            >
              {s.tag}
            </span>
            <Reveal>
              <div className="font-cond text-sm font-semibold uppercase tracking-[0.15em] text-green">{s.when}</div>
              <h3 className="mt-1 font-display text-2xl uppercase tracking-wide">{s.title}</h3>
              <div className="mt-1 text-sm text-grey">{s.where}</div>
              {s.text && <p className="mt-3 max-w-2xl leading-relaxed text-mid">{s.text}</p>}
            </Reveal>
          </li>
        ))}
        </ol>
      </div>
    </section>
  )
}

function Contact() {
  // Site sans back-end : le formulaire ouvre le client mail avec le message pré-rempli.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const body = `${f.get('message')}\n\n${f.get('nom')} — ${f.get('email')}`
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(String(f.get('sujet')))}&body=${encodeURIComponent(body)}`
  }
  const field =
    'w-full rounded-xl border border-paper/15 bg-navy/70 px-4 py-3 text-paper placeholder:text-grey focus:border-green focus:outline-none'
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/3 size-[40rem] -translate-x-1/2 rounded-full bg-green/10 blur-[120px]" />
      <div className="relative mx-auto max-w-3xl px-5 text-center">
        <Reveal>
          <div className="label mb-4 justify-center">Recruteurs</div>
          <h2 className="font-display text-[clamp(3rem,9vw,6.5rem)] uppercase leading-[0.9] pt-[0.12em]">
            Passez <span className="text-green">la passe</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-mid">
            Vous cherchez un développeur full-stack pour un stage à partir d'<strong className="text-paper">avril 2027</strong>&nbsp;?
            Contactez-moi directement ou via le formulaire.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="mt-10 grid gap-4 text-left">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm text-grey">
                Votre nom / entreprise
                <input className={field} name="nom" required autoComplete="organization" />
              </label>
              <label className="grid gap-1.5 text-sm text-grey">
                Votre e-mail
                <input className={field} type="email" name="email" required autoComplete="email" />
              </label>
            </div>
            <label className="grid gap-1.5 text-sm text-grey">
              Sujet
              <input className={field} name="sujet" required />
            </label>
            <label className="grid gap-1.5 text-sm text-grey">
              Votre message
              <textarea className={`${field} min-h-36`} name="message" required />
            </label>
            <div className="mt-2 text-center">
              <Magnetic>
                <button type="submit" className={`${btnSolid} px-10 py-4`}>Envoyer</button>
              </Magnetic>
            </div>
          </form>
        </Reveal>
        <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 font-cond text-sm font-semibold uppercase tracking-[0.15em]">
          <a className="text-mid hover:text-green" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a className="text-mid hover:text-green" href={GITHUB} target="_blank" rel="noopener">GitHub</a>
          <a className="text-mid hover:text-green" href={CV} target="_blank">Télécharger le CV</a>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <a href="#projets" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-green focus:px-4 focus:py-2 focus:text-ink">
        Aller aux projets
      </a>
      <Nav />
      <main className="relative z-10">
        <Hero />
        <Profile />
        <Projects />
        <Skills />
        <Timeline />
        <Contact />
      </main>
      <footer className="relative z-10 border-t border-paper/10 px-5 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 text-sm text-grey">
          <span className="font-display text-lg uppercase tracking-[0.15em] text-paper">Faël Baadi</span>
          <span>Portfolio Epitech — Bachelor 2ème année — 2026 / 2027</span>
        </div>
      </footer>
    </>
  )
}
