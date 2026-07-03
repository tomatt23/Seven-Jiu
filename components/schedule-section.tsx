'use client'

import { useState } from 'react'
import { Baby, Clock, Flame, Shirt, Sparkles, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { TabId } from './site-header'

type ModalityId = 'iniciante' | 'avancado' | 'nogi' | 'infantil'

const MODALITIES: {
  id: ModalityId
  name: string
  icon: typeof Shirt
  level: string
  desc: string
}[] = [
  {
    id: 'iniciante',
    name: 'Jiu-Jitsu Iniciante',
    icon: Shirt,
    level: 'Faixa Branca',
    desc: 'A porta de entrada da arte suave. Fundamentos, quedas seguras e as primeiras posições, no seu ritmo.',
  },
  {
    id: 'avancado',
    name: 'Jiu-Jitsu Avançado',
    icon: Flame,
    level: 'Azul +',
    desc: 'Jogo de alto nível: sequências, finalizações e sparring intenso para afiar sua estratégia.',
  },
  {
    id: 'nogi',
    name: 'No-Gi / Grappling',
    icon: Zap,
    level: 'Todos os níveis',
    desc: 'Sem kimono, com velocidade. Wrestling, leg locks e transições dinâmicas do grappling moderno.',
  },
  {
    id: 'infantil',
    name: 'Jiu-Jitsu Infantil',
    icon: Baby,
    level: '4 a 12 anos',
    desc: 'Disciplina, coordenação e autoconfiança. Um ambiente seguro onde a criança cresce brincando.',
  },
]

const DAYS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

type Slot = { time: string; label: string; modality: ModalityId }

const SCHEDULE: Record<string, Slot[]> = {
  Seg: [
    { time: '07:30', label: 'Misto - Kimono', modality: 'nogi' },
    { time: '18:00 a 18:45', label: 'Kids I e II', modality: 'infantil' },
    { time: '19:30', label: 'Misto - Kimono', modality: 'iniciante' },
    { time: '20:45', label: 'Iniciante', modality: 'avancado' },
  ],
  Ter: [
    { time: '08:00', label: 'Misto - Kimono', modality: 'iniciante' },
    { time: '19:30', label: 'Iniciante e feminino', modality: 'nogi' },
    { time: '20:45', label: 'Avançado', modality: 'avancado' },
  ],
  Qua: [
    { time: '07:30', label: 'Misto - Kimono', modality: 'nogi' },
    { time: '18:00 a 18:45', label: 'Kids I e II', modality: 'infantil' },
    { time: '19:30', label: 'Avançado', modality: 'iniciante' },
    { time: '20:45', label: 'Iniciante', modality: 'avancado' },
  ],
  Qui: [
    { time: '08:00', label: 'Kids I e II', modality: 'iniciante' },
    { time: '19:30', label: 'Iniciante e Feminino', modality: 'nogi' },
    { time: '20:45', label: 'No-Gi Kids', modality: 'avancado' },
  ],
  Sex: [
    { time: '07:30', label: 'No-Gi - Misto', modality: 'nogi' },
    { time: '18:30', label: 'No-Gi Kids', modality: 'infantil' },
    { time: '19:30', label: 'No-Gi - Misto', modality: 'iniciante' },
  ],
  Sáb: [
    { time: '10:00', label: 'Misto', modality: 'iniciante' },
  ],
}

const MODALITY_STYLES: Record<ModalityId, string> = {
  iniciante: 'border-l-2 border-l-primary/60 bg-secondary/60 text-foreground',
  avancado: 'border-l-2 border-l-primary bg-primary/15 text-foreground',
  nogi: 'border-l-2 border-l-primary/40 bg-secondary/40 text-foreground',
  infantil: 'border-l-2 border-l-primary/30 bg-card text-muted-foreground',
}

export function ScheduleSection({ onNavigate }: { onNavigate: (tab: TabId) => void }) {
  const [filter, setFilter] = useState<ModalityId | 'todas'>('todas')

  return (
    <div className="tab-panel-enter min-h-screen pt-28">
      <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
        {/* Heading */}
        <div className="reveal max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
            Nossa Grade
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold uppercase leading-tight text-balance text-foreground lg:text-6xl">
            Horários & Modalidades
          </h1>
          <p className="mt-4 text-muted-foreground text-pretty">
            Todo dia é dia de evoluir. Escolha sua modalidade, marque no calendário
            e traga sua energia para o tatame — do primeiro treino à faixa-preta.
          </p>
        </div>

        {/* Modality cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MODALITIES.map((m) => {
            const Icon = m.icon
            const activeFilter = filter === m.id
            return (
              <button
                key={m.id}
                onClick={() => setFilter(activeFilter ? 'todas' : m.id)}
                className={cn(
                  'reveal group flex flex-col rounded-xl border p-6 text-left transition-all duration-200',
                  activeFilter
                    ? 'border-primary bg-primary/10'
                    : 'border-border bg-card hover:border-primary/50',
                )}
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-border px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-muted-foreground">
                    {m.level}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold uppercase leading-tight text-foreground">
                  {m.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {m.desc}
                </p>
              </button>
            )
          })}
        </div>

        {/* Filter hint */}
        <div className="reveal mt-12 flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            <Sparkles className="h-4 w-4 text-primary" />
            Filtrar grade:
          </span>
          <button
            onClick={() => setFilter('todas')}
            className={cn(
              'rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors',
              filter === 'todas'
                ? 'bg-primary text-primary-foreground'
                : 'border border-border text-muted-foreground hover:text-foreground',
            )}
          >
            Todas
          </button>
          {MODALITIES.map((m) => (
            <button
              key={m.id}
              onClick={() => setFilter(m.id)}
              className={cn(
                'rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors',
                filter === m.id
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-border text-muted-foreground hover:text-foreground',
              )}
            >
              {m.name.replace('Jiu-Jitsu ', '')}
            </button>
          ))}
        </div>

        {/* Weekly grid */}
        <div className="reveal mt-8 overflow-x-auto rounded-xl border border-border bg-card">
          <div className="grid min-w-[720px] grid-cols-6 divide-x divide-border">
            {DAYS.map((day) => (
              <div key={day} className="flex flex-col">
                <div className="border-b border-border bg-secondary/40 px-4 py-3 text-center">
                  <span className="font-display text-sm font-bold uppercase tracking-widest text-foreground">
                    {day}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-2 p-3 pb-14">
                  {SCHEDULE[day].map((slot, idx) => {
                    const dimmed = filter !== 'todas' && slot.modality !== filter
                    return (
                      <div
                        key={`${day}-${idx}`}
                        className={cn(
                          'rounded-md px-3 py-2.5 transition-all duration-300',
                          MODALITY_STYLES[slot.modality],
                          dimmed && 'pointer-events-none opacity-20',
                        )}
                      >
                        <div className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-wider text-primary">
                          <Clock className="h-3 w-3" />
                          {slot.time}
                        </div>
                        <div className="mt-0.5 text-sm font-semibold">
                          {slot.label}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="reveal mt-12 flex flex-col items-center justify-between gap-6 rounded-xl border border-primary/30 bg-primary/5 p-8 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="font-display text-2xl font-bold uppercase text-foreground">
              Não sabe por onde começar?
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              A gente te guia. Comece pela aula experimental gratuita e descubra
              sua modalidade ideal.
            </p>
          </div>
          <button
            onClick={() => onNavigate('contato')}
            className="shrink-0 rounded-md bg-primary px-7 py-4 text-sm font-bold uppercase tracking-wider text-primary-foreground transition-all duration-200 hover:scale-[1.03] hover:brightness-110"
          >
            Agendar aula experimental
          </button>
        </div>
      </section>
    </div>
  )
}
