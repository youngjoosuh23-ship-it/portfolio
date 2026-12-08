"use client";

import { Bell, Check, MessageCircle } from 'lucide-react'
// Built with Stageshow (vendor/stageshow, MIT).
// Imported file by file, so the kit's brand artwork never enters the bundle
import { Button } from '@/vendor/stageshow/kit/controls'
import { Roll } from '@/vendor/stageshow/kit/motion'
import { Stage } from '@/vendor/stageshow/kit/stage'
import type { Act } from '@/vendor/stageshow/kit/act'
import type { Lang } from '@/lib/projects'
import { useLang } from '@/components/LangProvider'
import './matcha-card.css'

// Matcha's project card thumbnail: the app's map, full bleed, with the
// people checked in nearby as glassy name pins. A close-up of the product's
// own surface, so no device frame: at card size a phone would shrink its text.
//
// Beats: tap Minjae's pin, which lifts; his sheet rises from the bottom
// (name, field, distance, a Matcha request button); tap the button, which
// turns to Sent on itself; a beat later he accepts and the same button turns
// green: Start chat. Hold. A tap on the empty map closes the sheet, the seen
// cause for the reset.
//
// Real strings: the wordmark, the four names on the map, the sheet's name,
// tag and distance, the button.

const T = {
  ko: { names: ['지수', '민재', '하은', '준호'], tag: 'IT', dist: '120m', request: '말차 요청', sent: '요청 보냄', chat: '채팅하기' },
  en: { names: ['Jisu', 'Minjae', 'Haeun', 'Junho'], tag: 'IT', dist: '120m', request: 'Send Matcha', sent: 'Sent', chat: 'Start chat' },
} as const

type Req = 'idle' | 'sent' | 'accepted'
type S = { picked: boolean; sheet: boolean; req: Req }

const initial: S = { picked: false, sheet: false, req: 'idle' }
const POSTER: S = { picked: true, sheet: true, req: 'accepted' }

// Pins on the map, in stage pixels (their centers)
const PINS = [
  { x: 70, y: 98, tone: 'rose' },
  { x: 184, y: 72, tone: 'sage' },
  { x: 332, y: 100, tone: 'lilac' },
  { x: 268, y: 150, tone: 'peach' },
] as const

async function script(a: Act<S>) {
  await a.wait(800)

  // 1. Tap Minjae: his pin lifts, his sheet rises
  a.mark('pick')
  await a.move('pin-1')
  await a.click()
  await a.set({ picked: true })
  await a.wait(150)
  await a.set({ sheet: true })
  await a.wait(1000)

  // 2. Send the request: the button changes on itself
  a.mark('request')
  await a.move({ at: 'request', x: 0.5, y: 0.5 })
  await a.click()
  await a.set({ req: 'sent' })
  await a.wait(1400)

  // 3. He accepts: the same button turns green
  a.mark('accepted')
  await a.set({ req: 'accepted' })
  await a.wait(2400)

  // 4. A tap on the empty map closes the sheet
  a.mark('close')
  await a.move({ x: 120, y: 44 })
  await a.click()
  await a.set({ sheet: false, picked: false })
  await a.wait(600)
  await a.snap({ req: 'idle' })
  await a.wait(300)
}

export function MatchaCard({ lang = 'ko' }: { lang?: Lang }) {
  const t = T[lang]
  return (
    <Stage<S> width={400} height={200} initial={initial} poster={POSTER} script={script} cursor={{ at: { x: 120, y: 44 }, style: 'touch' }} className="mc">
      {(s) => (
        <>
          <MapGround />

          <div className="mc-top">
            <span className="mc-brand">Matcha</span>
            <span className="mc-icons">
              <span className="mc-icon"><Bell size={13} strokeWidth={2} /></span>
              <span className="mc-icon"><MessageCircle size={13} strokeWidth={2} /></span>
            </span>
          </div>

          {/* My own position */}
          <span className="mc-me" style={{ left: 214, top: 106 }} />

          {PINS.map((p, i) => (
            <span
              key={i}
              className="mc-pin"
              data-tone={p.tone}
              data-target={`pin-${i}`}
              data-picked={(i === 1 && s.picked) || undefined}
              style={{ left: p.x, top: p.y }}
            >
              {t.names[i]}
            </span>
          ))}

          <div className="mc-sheet" data-on={s.sheet || undefined}>
            {/* A short name fills the disc, as in the app; a long one shows its initial */}
            <span className="mc-avatar" data-tone="sage">{t.names[1].length > 2 ? t.names[1][0] : t.names[1]}</span>
            <span className="mc-who">
              <span className="mc-name">{t.names[1]}</span>
              <span className="mc-tag">{t.tag}</span>
              <span className="mc-dist">{t.dist}</span>
            </span>
            <Button
              variant="primary"
              className="mc-request"
              data-req={s.req}
              data-target="request"
              icon={s.req === 'accepted' ? <Check size={12} strokeWidth={2.5} /> : undefined}
            >
              <Roll variant="fade">{s.req === 'idle' ? t.request : s.req === 'sent' ? t.sent : t.chat}</Roll>
            </Button>
          </div>
        </>
      )}
    </Stage>
  )
}

// The app's map: a pale ground, a park, a few roads. Filler, so it bleeds.
function MapGround() {
  return (
    <svg className="mc-map" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="400" height="200" fill="#dedcd0" />
      <ellipse cx="232" cy="112" rx="70" ry="40" fill="#cfd8bf" />
      <ellipse cx="40" cy="30" rx="60" ry="34" fill="#d3dbc4" />
      <g fill="none" stroke="#f4f2ea" strokeLinecap="round">
        <path d="M-10 58 C 110 40, 250 44, 410 70" strokeWidth="7" />
        <path d="M150 -10 C 140 70, 150 140, 136 210" strokeWidth="6" />
        <path d="M-10 168 C 120 150, 260 176, 410 150" strokeWidth="5" />
        <path d="M300 -10 L 380 210" strokeWidth="4" />
        <path d="M150 58 L 300 0" strokeWidth="3" stroke="#e9e6db" />
      </g>
    </svg>
  )
}

// The card thumbnail, in the site's current language
export default function MatchaCardLocalized() {
  const { lang } = useLang()
  return <MatchaCard lang={lang} />
}
