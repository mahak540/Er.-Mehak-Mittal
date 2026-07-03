import { NavLink, Outlet } from 'react-router-dom'
import { Menu, Moon, Sun, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navLinks, profile } from '../data/siteData'

export default function Layout({ darkMode, setDarkMode }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(120,119,198,0.18),_transparent_28%),linear-gradient(135deg,_#f8fafc_0%,_#f1f5f9_100%)] text-slate-900 transition-colors duration-300 dark:bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.24),_transparent_30%),linear-gradient(135deg,_#020617_0%,_#111827_100%)] dark:text-slate-100">
      <header className="sticky top-0 z-50 border-b border-white/40 bg-white/70 backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-950/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <NavLink to="/" className="flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-slate-700 uppercase dark:text-slate-100">
            <span className="rounded-full border border-slate-300 bg-white/80 p-2 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <Sparkles size={16} />
            </span>
            {profile.fullName}
          </NavLink>
          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${isActive ? 'text-indigo-600 dark:text-indigo-300' : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'}`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDarkMode((value) => !value)}
              className="rounded-full border border-slate-300 bg-white/80 p-2 text-slate-700 shadow-sm transition hover:-translate-y-0.5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((value) => !value)}
              className="rounded-full border border-slate-300 bg-white/80 p-2 text-slate-700 shadow-sm md:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              aria-label="Toggle navigation"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white/90 px-4 py-4 backdrop-blur-md md:hidden dark:border-slate-800 dark:bg-slate-950/90">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `text-sm font-medium ${isActive ? 'text-indigo-600 dark:text-indigo-300' : 'text-slate-600 dark:text-slate-300'}`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>

      <footer className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-slate-200/80 px-4 py-8 text-sm text-slate-600 dark:border-slate-800/80 dark:text-slate-400 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {profile.fullName}</p>
          <div className="flex gap-4">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-indigo-600 dark:hover:text-indigo-300">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-indigo-600 dark:hover:text-indigo-300">
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
