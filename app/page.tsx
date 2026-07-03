'use client'

import { useCallback, useState } from 'react'
import { ContactSection } from '@/components/contact-section'
import { HomeSection } from '@/components/home-section'
import { ScheduleSection } from '@/components/schedule-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader, type TabId } from '@/components/site-header'
import { useReveal } from '@/components/use-reveal'

export default function Page() {
  const [tab, setTab] = useState<TabId>('home')

  // Re-run reveal observer whenever the active tab changes.
  useReveal([tab])

  const navigate = useCallback((next: TabId) => {
    setTab(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return (
    <main className="min-h-screen bg-background">
      <SiteHeader active={tab} onNavigate={navigate} />

      {tab === 'home' && <HomeSection onNavigate={navigate} />}
      {tab === 'grade' && <ScheduleSection onNavigate={navigate} />}
      {tab === 'contato' && <ContactSection />}

      <SiteFooter onNavigate={navigate} />
    </main>
  )
}
