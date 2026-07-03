'use client'

import { useState } from 'react'
import {
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
  Share2,
} from 'lucide-react'

const INFO = [
  {
    icon: MapPin,
    label: 'Endereço',
    value: 'Rua Dr. Nilo Machado, 378',
    sub: 'Osasco · SP',
  },
  {
    icon: Phone,
    label: 'WhatsApp',
    value: '(11) 94000-0086',
    sub: 'Seg a Sáb, 07h às 22h',
  },
  {
    icon: Mail,
    label: 'E-mail',
    value: '',
    sub: 'Resposta em até 24h',
  },
  {
    icon: Clock,
    label: 'Horário',
    value: 'Seg — Sex: 06h às 22h',
    sub: 'Sábado: 08h às 13h',
  },
]

const SOCIALS = [
  { icon: Share2, label: 'Instagram', handle: '@sevenjiujitsu' },
  { icon: Globe, label: 'YouTube', handle: 'Seven BJJ TV' },
]

export function ContactSection() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <div className="tab-panel-enter min-h-screen pt-28">
      <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
        {/* Heading */}
        <div className="reveal max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
            Venha nos visitar
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold uppercase leading-tight text-balance text-foreground lg:text-6xl">
            Localização & Contato
          </h1>
          <p className="mt-4 text-muted-foreground text-pretty">
            O tatame está esperando por você. Agende sua aula experimental, tire
            suas dúvidas ou simplesmente venha sentir a energia da Família Seven
            de perto.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Left: form */}
          <div className="reveal rounded-xl border border-border bg-card p-7 lg:p-8">
            <h2 className="font-display text-2xl font-bold uppercase text-foreground">
              Agende sua aula experimental
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Preencha e nossa equipe entra em contato para marcar seu primeiro
              treino gratuito.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="nome" label="Nome completo" placeholder="Seu nome" />
                <Field
                  id="telefone"
                  label="WhatsApp"
                  placeholder="(11) 9 0000-0000"
                  type="tel"
                />
              </div>
              <Field
                id="email"
                label="E-mail"
                placeholder="voce@email.com"
                type="email"
              />
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="modalidade"
                  className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                >
                  Modalidade de interesse
                </label>
                <select
                  id="modalidade"
                  className="rounded-md border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary"
                >
                  <option>Jiu-Jitsu Iniciante</option>
                  <option>Jiu-Jitsu Avançado</option>
                  <option>No-Gi / Grappling</option>
                  <option>Jiu-Jitsu Infantil</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="mensagem"
                  className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                >
                  Mensagem (opcional)
                </label>
                <textarea
                  id="mensagem"
                  rows={3}
                  placeholder="Conte um pouco sobre você e seus objetivos..."
                  className="resize-none rounded-md border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
                />
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-4 text-sm font-bold uppercase tracking-wider text-primary-foreground transition-all duration-200 hover:scale-[1.02] hover:brightness-110"
              >
                {sent ? (
                  'Recebemos! Bora treinar 🥋'
                ) : (
                  <>
                    Quero treinar
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>
              <p className="text-center text-xs text-muted-foreground">
                {sent
                  ? 'Nossa equipe entrará em contato em breve.'
                  : 'Primeira aula 100% gratuita e sem compromisso.'}
              </p>
            </form>
          </div>

          {/* Right: info + map */}
          <div className="flex flex-col gap-6">
            <div className="reveal grid gap-4 sm:grid-cols-2">
              {INFO.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.label}
                    className="rounded-xl border border-border bg-card p-5"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {item.label}
                    </p>
                    <p className="mt-1 font-semibold text-foreground">
                      {item.value}
                    </p>
                    <p className="text-sm text-muted-foreground">{item.sub}</p>
                  </div>
                )
              })}
            </div>

            {/* Socials */}
            <div className="reveal flex flex-col gap-3 sm:flex-row">
              {SOCIALS.map((s) => {
                const Icon = s.icon
                return (
                  <a
                    key={s.label}
                    href="#"
                    className="group flex flex-1 items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/60"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="flex flex-col leading-tight">
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {s.label}
                      </span>
                      <span className="font-semibold text-foreground">
                        {s.handle}
                      </span>
                    </span>
                  </a>
                )
              })}
            </div>

            {/* Map */}
            <div className="reveal relative flex-1 overflow-hidden rounded-xl border border-border">
              <iframe
                title="Mapa da Seven Jiu-Jitsu"
                src="https://www.google.com/maps?q=S%C3%A3o%20Paulo%20centro&z=14&output=embed"
                className="h-full min-h-[260px] w-full grayscale contrast-125"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-background to-transparent px-5 py-4">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-sm font-semibold text-foreground">
                  Seven Jiu-Jitsu · Av. dos Campeões, 777
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function Field({
  id,
  label,
  placeholder,
  type = 'text',
}: {
  id: string
  label: string
  placeholder: string
  type?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        className="rounded-md border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
      />
    </div>
  )
}
