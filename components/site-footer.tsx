'use client'

import { Globe, Share2 } from 'lucide-react'
import type { TabId } from './site-header'

export function SiteFooter({ onNavigate }: { onNavigate: (tab: TabId) => void }) {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary font-display text-xl font-bold text-primary-foreground">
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
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              A arte suave transforma corpo, mente e caráter. Na Seven, você não
              treina sozinho — você faz parte de uma família. Oss.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href="#"
                aria-label="Instagram da Seven Jiu-Jitsu"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Share2 className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="YouTube da Seven Jiu-Jitsu"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Globe className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-widest text-foreground">
              Navegação
            </h4>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              {[
                { id: 'home' as TabId, label: 'Início' },
                { id: 'grade' as TabId, label: 'Horários & Modalidades' },
                { id: 'contato' as TabId, label: 'Localização & Contato' },
              ].map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => onNavigate(l.id)}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-widest text-foreground">
              Contato
            </h4>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-muted-foreground">
              <li>Rua Dr. Nilo Machado, 378</li>
              <li>Osasco · SP</li>
              <li>(11) 94000-0086</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Seven Jiu-Jitsu. Todos os direitos
            reservados.
          </p>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Respeito · Disciplina · Evolução · Irmandade
          </p>
        </div>
      </div>
    </footer>
  )
}
