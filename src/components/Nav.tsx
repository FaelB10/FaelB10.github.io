import { useEffect, useState } from 'react'

const links = [
  ['#profil', 'Profil'],
  ['#projets', 'Projets'],
  ['#competences', 'Compétences'],
  ['#parcours', 'Parcours'],
] as const

export default function Nav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page">
      <nav aria-label="Navigation principale" className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="text-lg font-semibold">Faël Baadi</a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="text-[15px] text-secondary transition-colors duration-150 hover:text-primary">
              {label}
            </a>
          ))}
          <a href="#contact" className="btn btn-quiet !h-9 !px-4 !text-[15px]">Me contacter</a>
        </div>

        <button
          type="button"
          className="-mr-2 h-11 rounded-lg px-2 font-medium md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen(o => !o)}
        >
          {open ? 'Fermer' : 'Menu'}
        </button>
      </nav>

      {open && (
        <ul id="menu-mobile" className="absolute inset-x-0 top-full border-y border-line bg-page px-6 py-2 md:hidden">
          {[...links, ['#contact', 'Contact'] as const].map(([href, label]) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)} className="flex h-12 items-center text-lg">{label}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
