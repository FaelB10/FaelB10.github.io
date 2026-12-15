import { type FormEvent } from 'react'
import HeroVideo from './components/HeroVideo'
import Nav from './components/Nav'
import Projects from './components/Projects'
import { CV, EMAIL, GITHUB, languages, skillGroups, softSkills, stats, timeline } from './data'

function Hero() {
  return (
    <section id="top" className="wrap grid items-center gap-12 py-12 md:py-16 lg:min-h-[calc(100svh-65px)] lg:grid-cols-[5fr_7fr]">
      <div className="enter">
        {/* padding-top : le tréma du Ë dépasse de l'interligne serré */}
        <h1 className="pt-[0.22em] font-name text-[clamp(72px,10vw,136px)] uppercase leading-[0.96]">
          Faël <br />Baadi
        </h1>
        <p className="mt-6 text-2xl font-medium">Développeur full-stack</p>
        <p className="mt-3 max-w-md text-balance text-lg leading-7 text-secondary">
          En 2ème année de Bachelor Informatique à Epitech Nice, je cherche un stage en développement à partir
          d'avril&nbsp;2027
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={CV} target="_blank" className="btn btn-main">Télécharger mon CV</a>
          <a href="#projets" className="btn btn-quiet">Voir mes projets</a>
        </div>
      </div>
      <div className="enter [animation-delay:60ms]"><HeroVideo /></div>
    </section>
  )
}

function Profile() {
  return (
    <section id="profil" className="section">
      <div className="wrap grid gap-10 md:grid-cols-[280px_1fr] md:gap-16">
        <img
          src="img/fael.webp"
          width={840}
          height={1076}
          loading="lazy"
          alt="Faël Baadi"
          className="aspect-[4/5] w-full max-w-[280px] rounded-2xl object-cover object-top"
        />
        <div>
          <h2 className="title">Qui suis-je ?</h2>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-7 text-secondary">
            <p>
              Étudiant en 2ème année de Bachelor Informatique à Epitech Nice, je développe des applications full-stack
              en équipe, du front-end au déploiement&nbsp;: React et Next.js côté interface, Node.js et PostgreSQL côté
              serveur, Docker et CI/CD pour livrer.
            </p>
            <p>
              Sérieux et à l'aise en équipe, habitué aux sprints Agile, je recherche un stage en développement à partir
              d'<span className="text-primary">avril 2027</span>.
            </p>
          </div>
          <dl className="mt-10 grid max-w-2xl gap-x-8 gap-y-6 border-t border-line pt-6 sm:grid-cols-[160px_1fr]">
            <dt className="text-muted">En bref</dt>
            <dd>{stats.map(s => `${s.value}${s.suffix} ${s.label.toLowerCase()}`).join(', ')}</dd>
            <dt className="text-muted">Langues</dt>
            <dd>{languages.map((l, i) => `${i ? l.name.toLowerCase() : l.name} ${l.level.toLowerCase()}`).join(', ')}</dd>
            <dt className="text-muted">Qualités</dt>
            <dd>{softSkills.map((s, i) => (i ? s[0].toLowerCase() + s.slice(1) : s)).join(', ')}</dd>
          </dl>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="competences" className="section">
      <div className="wrap grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-16">
        <h2 className="title">Mes compétences</h2>
        <dl className="border-b border-line">
          {skillGroups.map(g => (
            <div key={g.title} className="grid gap-1 border-t border-line py-4 sm:grid-cols-[220px_1fr] sm:gap-6">
              <dt className="text-muted">{g.title}</dt>
              <dd className="text-lg leading-6">{g.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Timeline() {
  return (
    <section id="parcours" className="section">
      <div className="wrap grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-16">
        <h2 className="title">Mon parcours</h2>
        <ol className="border-b border-line">
          {timeline.map(s => (
            <li key={s.title} className="grid gap-2 border-t border-line py-6 sm:grid-cols-[220px_1fr] sm:gap-6">
              <p className={`leading-7 ${s.current ? 'text-accent' : 'text-muted'}`}>{s.when}</p>
              <div>
                <h3 className="text-xl font-medium">{s.title}</h3>
                <p className="mt-1 text-secondary">{s.where}</p>
                {s.text && <p className="mt-3 max-w-xl leading-6 text-secondary">{s.text}</p>}
              </div>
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
  const field = 'mt-2 block w-full rounded-[10px] border border-field bg-card px-4 text-base text-primary'
  return (
    <section id="contact" className="section">
      <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="title">Me contacter</h2>
          <p className="mt-6 max-w-md text-lg leading-7 text-secondary">
            Vous cherchez un développeur full-stack pour un stage à partir d'avril 2027&nbsp;? Contactez-moi directement
            ou via le formulaire.
          </p>
          <ul className="mt-8 space-y-3 text-lg">
            <li><a className="link" href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><a className="link" href={GITHUB} target="_blank" rel="noopener">GitHub</a></li>
            <li><a className="link" href={CV} target="_blank">Télécharger le CV</a></li>
          </ul>
        </div>
        <form onSubmit={onSubmit} className="grid gap-5 text-[15px]">
          <div className="grid gap-5 sm:grid-cols-2">
            <label>Nom ou entreprise<input className={`${field} h-12`} name="nom" required autoComplete="name" /></label>
            <label>E-mail<input className={`${field} h-12`} type="email" name="email" required autoComplete="email" /></label>
          </div>
          <label>Sujet<input className={`${field} h-12`} name="sujet" required /></label>
          <label>Message<textarea className={`${field} min-h-36 py-3`} name="message" required /></label>
          <button type="submit" className="btn btn-main justify-self-start">Envoyer</button>
        </form>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <a href="#projets" className="btn btn-main sr-only focus:not-sr-only focus:!fixed focus:left-3 focus:top-3 focus:z-[60] focus:!px-5 focus:!py-3">
        Aller aux projets
      </a>
      <Nav />
      <main>
        <Hero />
        <Profile />
        <Projects />
        <Skills />
        <Timeline />
        <Contact />
      </main>
      <footer className="border-t border-line py-8 text-[15px] text-muted">
        <div className="wrap flex flex-wrap justify-between gap-2">
          <span>Faël Baadi, Epitech Nice, 2026 / 2027</span>
          <span>Mis à jour en décembre 2026</span>
        </div>
      </footer>
    </>
  )
}
