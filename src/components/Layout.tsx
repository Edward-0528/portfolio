import { useEffect, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { PERSON } from '../site'

/** Scroll to the top on a new page, or to the #section in the URL. */
function useScrollOnNavigate() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
}

const YEAR = new Date().getFullYear()

const NAV = [
  { to: '/#work', label: 'Work' },
  { to: '/#approach', label: 'Approach' },
  { to: '/#contact', label: 'Contact' },
]

export function Layout({ children }: { children: ReactNode }) {
  useScrollOnNavigate()

  return (
    <div className="min-h-screen overflow-x-clip bg-paper font-body text-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 btn-primary">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
        <div className="wrap flex items-center gap-6 py-4">
          <Link to="/" className="mr-auto whitespace-nowrap text-[16px] font-semibold tracking-[-0.01em] sm:text-[17px]">
            {PERSON.name}
          </Link>
          <nav aria-label="Main" className="flex items-center gap-4 text-[15px] sm:gap-7 sm:text-[16px]">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className={`text-muted hover:text-ink ${n.label === 'Approach' ? 'hidden sm:inline' : ''}`}>
                {n.label}
              </Link>
            ))}
            <a href={PERSON.resume} className="text-muted hover:text-ink">
              Résumé
            </a>
          </nav>
        </div>
      </header>

      <main id="main">{children}</main>

      <footer className="border-t border-line">
        <div className="wrap flex flex-wrap items-center gap-x-8 gap-y-3 py-8 text-[14px] text-muted">
          <span>© {YEAR} {PERSON.name}</span>
          <span>
            App policies: <Link to="/coreplus" className="underline underline-offset-2 hover:text-ink">Core+</Link>,{' '}
            <a href="https://myvaulttcg.com/support/" className="underline underline-offset-2 hover:text-ink">Vault TCG</a>,{' '}
            <Link to="/cmw/policy" className="underline underline-offset-2 hover:text-ink">Cross My Words</Link>,{' '}
            <Link to="/wordtrace/policy" className="underline underline-offset-2 hover:text-ink">WordTrace</Link>
          </span>
        </div>
      </footer>
    </div>
  )
}
