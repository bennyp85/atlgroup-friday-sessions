import { useEffect, useState } from 'react'
import { NavLink, Link, Outlet, useLocation } from 'react-router'
import { TabletSmartphone, HeartHandshake, Menu, X } from 'lucide-react'
import { guides } from '@/data/guides'
import { sessions } from '@/data/sessions'

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/guides', label: 'How-to guides' },
  { to: '/faq', label: 'Common questions' },
  { to: '/sessions', label: 'Sessions' },
  { to: '/phone-guide', label: 'Phone guide' },
  { to: '/program', label: 'Program' },
  { to: '/about', label: 'About' },
]

function pageTitleForPath(pathname: string): string {
  const siteName = 'ATLGroup Friday Sessions'
  if (pathname === '/') return siteName
  if (pathname === '/guides' || pathname === '/walkthroughs') {
    return `How-to guides | ${siteName}`
  }
  if (pathname.startsWith('/guides/') || pathname.startsWith('/walkthroughs/')) {
    const slug = pathname.split('/')[2]
    const guide = guides.find((g) => g.slug === slug)
    return guide ? `${guide.title} | ${siteName}` : `How-to guide | ${siteName}`
  }
  if (pathname === '/faq') return `Common questions | ${siteName}`
  if (pathname === '/sessions') return `Session recaps | ${siteName}`
  if (pathname.startsWith('/sessions/')) {
    const id = pathname.split('/')[2]
    const session = sessions.find((s) => s.id === id)
    return session
      ? `Week ${session.week}: ${session.title} | ${siteName}`
      : `Session recap | ${siteName}`
  }
  if (pathname === '/phone-guide') return `Phone buying guide | ${siteName}`
  if (pathname === '/link-to-windows') return `Link to Windows | ${siteName}`
  if (pathname === '/program') return `Term 4 program | ${siteName}`
  if (pathname === '/about') return `About ATLGroup | ${siteName}`
  return siteName
}

export default function SiteLayout() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.title = pageTitleForPath(pathname)
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex min-h-12 items-center gap-2.5 text-xl font-bold tracking-tight text-primary no-underline"
          >
            <TabletSmartphone className="h-7 w-7 shrink-0" aria-hidden />
            <span>ATLGroup</span>
            <span className="hidden text-base font-semibold text-muted-foreground sm:inline">
              Friday Sessions
            </span>
          </Link>

          <button
            type="button"
            className="inline-flex min-h-12 items-center gap-2 rounded-lg border-2 border-input bg-card px-4 py-2 text-lg font-bold text-foreground md:hidden"
            aria-expanded={menuOpen}
            aria-controls="main-nav-list"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <X className="h-6 w-6 shrink-0" aria-hidden />
            ) : (
              <Menu className="h-6 w-6 shrink-0" aria-hidden />
            )}
            <span>{menuOpen ? 'Close menu' : 'Menu'}</span>
          </button>

          <nav
            aria-label="Main"
            className={`${menuOpen ? 'block w-full' : 'hidden'} md:block md:w-auto`}
          >
            <ul
              id="main-nav-list"
              className="flex flex-col gap-2 pt-2 md:flex-row md:flex-wrap md:items-center md:gap-1 md:pt-0"
            >
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      [
                        'flex min-h-12 items-center rounded-lg px-4 py-2.5 text-lg font-semibold no-underline transition-colors',
                        isActive
                          ? 'bg-primary text-primary-foreground underline decoration-2 underline-offset-4'
                          : 'text-foreground hover:bg-secondary',
                      ].join(' ')
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 outline-none"
      >
        <Outlet />
      </main>

      <footer className="border-t bg-secondary/60">
        <div className="mx-auto max-w-5xl space-y-3 px-4 py-8 text-base">
          <p className="flex items-start gap-2.5 font-medium">
            <HeartHandshake className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden />
            <span>
              A note on privacy: these recaps and guides share only the lessons
              we learn together — personal stories stay in the room.
            </span>
          </p>
          <p className="font-medium text-muted-foreground">
            ATLGroup · Mount Street Neighbourhood House · Fridays 9:30 – 11:00 am
          </p>
        </div>
      </footer>
    </div>
  )
}
