import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const links = [
  ['#profil', 'Profil'],
  ['#projets', 'Projets'],
  ['#competences', 'Compétences'],
  ['#parcours', 'Parcours'],
  ['#contact', 'Contact'],
] as const

/** Barre flottante en verre (inspirée de « Floating Glassmorphic Navbar », 21st.dev). */
export default function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  // Surligne la section visible
  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links.forEach(([href]) => { const el = document.querySelector(href); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])

  return (
    <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-3">
      <nav
        aria-label="Navigation principale"
        className="flex w-full max-w-5xl items-center justify-between gap-4 rounded-full border border-paper/10 bg-ink/60 py-2 pl-5 pr-2 shadow-[0_8px_30px_rgb(0_0_0/0.35)] backdrop-blur-xl"
      >
        <a href="#top" className="font-display text-lg uppercase tracking-[0.2em]">
          <span className="text-green">F.</span>Baadi
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map(([href, label]) => (
            <li key={href}>
              <a
                href={href}
                aria-current={active === href ? 'true' : undefined}
                className="relative rounded-full px-3.5 py-1.5 font-cond text-sm font-semibold uppercase tracking-[0.12em] text-grey transition-colors hover:text-paper aria-[current]:text-paper"
              >
                {active === href && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-paper/10" />
                )}
                {label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden rounded-full bg-green px-4 py-2 font-cond text-xs font-semibold uppercase tracking-[0.12em] text-ink sm:inline-block"
        >
          Stage — Avril 2027
        </a>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-full border border-paper/15 md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen(o => !o)}
        >
          <span aria-hidden="true" className="relative block h-3 w-4">
            <span className={`absolute left-0 h-px w-4 bg-paper transition-transform ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
            <span className={`absolute left-0 h-px w-4 bg-paper transition-transform ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
          </span>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="menu-mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute inset-x-3 top-16 rounded-3xl border border-paper/10 bg-ink/90 p-3 backdrop-blur-xl md:hidden"
          >
            {links.map(([href, label]) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 font-cond text-lg font-semibold uppercase tracking-[0.12em] hover:bg-paper/5"
                >
                  {label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
