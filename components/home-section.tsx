'use client'

import Image from 'next/image'
import { ArrowRight, Handshake, Heart, ShieldCheck, TrendingUp, Users } from 'lucide-react'
import type { TabId } from './site-header'

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Respeito',
    text: 'Tudo começa com a saudação. No tatame, mestre, faixa-branca e campeão se cumprimentam como iguais.',
  },
  {
    icon: TrendingUp,
    title: 'Evolução Constante',
    text: 'Faixa por faixa, aula por aula. A arte suave recompensa quem aparece todos os dias e confia no processo.',
  },
  {
    icon: Heart,
    title: 'Disciplina',
    text: 'A consistência vence o talento. Construímos hábitos fortes dentro e fora do tatame.',
  },
  {
    icon: Handshake,
    title: 'Irmandade',
    text: 'Seu parceiro de treino não é seu adversário — é quem te faz crescer a cada rola.',
  },
  {
    icon: Users,
    title: 'Família Seven',
    text: 'Aqui você não treina sozinho. Você entra para uma família que apoia dentro e fora das quatro linhas.',
  },
]

const STATS = [
  { value: '500+', label: 'Alunos ativos' },
  { value: '20', label: 'Anos de tatame' },
  { value: '30+', label: 'Faixas-pretas formadas' },
  { value: '6', label: 'Dias por semana' },
]

export function HomeSection({ onNavigate }: { onNavigate: (tab: TabId) => void }) {
  return (
    <div className="tab-panel-enter">
      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden">
        <Image
          src="/images/hero-bjj.png"
          alt="Mestre faixa-preta de Jiu-Jitsu em pé sobre o tatame sob um foco de luz vermelha"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />

        <div className="relative mx-auto w-full max-w-7xl px-5 pt-28 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              Seven Jiu-Jitsu · Arte Suave
            </span>
            <h1 className="mt-6 font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight text-balance text-foreground sm:text-6xl lg:text-7xl">
              Descubra a força da{' '}
              <span className="text-primary">consistência</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
              Mais que uma academia, uma família sobre o tatame. Venha treinar
              Jiu-Jitsu com quem transforma disciplina em estilo de vida — do
              primeiro dia à faixa-preta.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <button
                onClick={() => onNavigate('contato')}
                className="group inline-flex items-center justify-center gap-2 rounded-md bg-primary px-7 py-4 text-sm font-bold uppercase tracking-wider text-primary-foreground transition-all duration-200 hover:scale-[1.03] hover:brightness-110"
              >
                Agendar Aula Experimental
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => onNavigate('grade')}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-secondary/40 px-7 py-4 text-sm font-bold uppercase tracking-wider text-foreground backdrop-blur transition-colors hover:border-primary/60 hover:text-primary"
              >
                Ver Modalidades
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground md:flex">
          <span className="text-[0.6rem] font-semibold uppercase tracking-[0.3em]">
            Role para baixo
          </span>
          <span className="h-10 w-px animate-pulse bg-gradient-to-b from-primary to-transparent" />
        </div>
      </section>

      {/* STATS BAR */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-border px-5 lg:grid-cols-4 lg:px-8">
          {STATS.map((s) => (
            <div key={s.label} className="reveal flex flex-col items-center px-4 py-8 text-center">
              <span className="font-display text-4xl font-bold text-primary lg:text-5xl">
                {s.value}
              </span>
              <span className="mt-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* IMAGE SHOWCASE */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
            Gi & No-Gi
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-tight text-balance text-foreground lg:text-5xl">
            Dois estilos, uma mesma arte
          </h2>
          <p className="mt-4 text-muted-foreground text-pretty">
            Do rigor técnico do kimono à velocidade do No-Gi, você desenvolve um
            jogo completo. Escolha o caminho — ou domine os dois.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {[
            {
              src: '/images/gi-training.png',
              tag: 'Kimono / Gi',
              title: 'A base tradicional',
              text: 'Pegadas, estrangulamentos e o xadrez tático da arte suave clássica.',
            },
            {
              src: '/images/nogi-training.png',
              tag: 'No-Gi',
              title: 'Ritmo e explosão',
              text: 'Transições rápidas, wrestling e o jogo dinâmico do grappling moderno.',
            },
          ].map((card) => (
            <article
              key={card.tag}
              className="reveal group relative overflow-hidden rounded-xl border border-border"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={card.src || '/placeholder.svg'}
                  alt={`Treino de ${card.tag} na Seven Jiu-Jitsu`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
                  {card.tag}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold uppercase text-foreground">
                  {card.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{card.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* VALUES */}
      <section className="border-t border-border bg-card/40">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <div className="reveal max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
              Nossos Pilares
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-tight text-balance text-foreground lg:text-5xl">
              O que nos torna uma família
            </h2>
            <p className="mt-4 text-muted-foreground text-pretty">
              Os valores da Seven não ficam pendurados na parede — eles vivem em
              cada saudação, cada rolamento e cada faixa que amarramos juntos.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v, i) => {
              const Icon = v.icon
              const wide = i === 4 ? 'lg:col-span-1 sm:col-span-2' : ''
              return (
                <div
                  key={v.title}
                  className={`reveal group rounded-xl border border-border bg-card p-7 transition-colors hover:border-primary/50 ${wide}`}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold uppercase tracking-wide text-foreground">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {v.text}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>


    </div>
  )
}
