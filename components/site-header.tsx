'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export type TabId = 'home' | 'grade' | 'contato'

const NAV: { id: TabId; label: string }[] = [
  { id: 'home', label: 'Início' },
  { id: 'grade', label: 'Horários' },
  { id: 'contato', label: 'Localização' },
]

export function SiteHeader({
  active,
  onNavigate,
}: {
  active: TabId
  onNavigate: (tab: TabId) => void
}) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (tab: TabId) => {
    onNavigate(tab)
    setMenuOpen(false)
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-border bg-background/90 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        {/* Logo */}
        <button
          onClick={() => handleNav('home')}
          className="group flex items-center gap-3"
          aria-label="Seven Jiu-Jitsu — página inicial"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary font-display text-xl font-bold leading-none text-primary-foreground">
            7
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold uppercase tracking-widest text-foreground">
              Seven
            </span>
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-primary">
              Jiu-Jitsu
            </span>
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={cn(
                'relative px-4 text-sm font-semibold uppercase tracking-wider transition-colors py-1.5',
                active === item.id
                  ? 'text-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {item.label}
              <span
                className={cn(
                  'absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-primary transition-transform duration-300',
                  active === item.id ? 'scale-x-100' : 'scale-x-0',
                )}
              />
            </button>
          ))}
        </nav>

        <div className="hidden md:block">
          <button
            onClick={() => handleNav('contato')}
            className="rounded-md bg-primary px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-primary-foreground transition-transform duration-200 hover:scale-[1.03] hover:brightness-110"
          >
            Aula Experimental
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground md:hidden"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-border bg-background/95 backdrop-blur-md md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-5 py-4">
            {NAV.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={cn(
                  'py-3 text-left text-base font-semibold uppercase tracking-wider transition-colors',
                  active === item.id ? 'text-primary' : 'text-foreground',
                )}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNav('contato')}
              className="mt-3 rounded-md bg-primary px-5 py-3 text-center text-sm font-bold uppercase tracking-wider text-primary-foreground"
            >
              Agendar Aula Experimental
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
