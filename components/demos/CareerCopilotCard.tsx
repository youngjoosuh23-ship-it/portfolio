"use client";

import { FileText, X } from 'lucide-react'
// Built with Stageshow (vendor/stageshow, MIT).
// Imported file by file, so the kit's brand artwork never enters the bundle
import { Badge, Button } from '@/vendor/stageshow/kit/controls'
import { Bar, Window } from '@/vendor/stageshow/kit/window'
import { Count, Roll, States } from '@/vendor/stageshow/kit/motion'
import { Meter } from '@/vendor/stageshow/kit/parts/Meter'
import { Spinner } from '@/vendor/stageshow/kit/parts/Spinner'
import { Stage } from '@/vendor/stageshow/kit/stage'
import type { Act } from '@/vendor/stageshow/kit/act'
import type { Lang } from '@/lib/projects'
import { useLang } from '@/components/LangProvider'
import './cc-card.css'

// Career Copilot's project card thumbnail. A cream web app in a browser
// window, pinned top-left and fading out at its foot into the dark card; the
// result card straddles the window's right edge, over its address bar and
// margin.
//
// Beats: paste a job description into the empty field (Cmd+V); press
// Analyze, which goes pending on itself; the result card resolves: the score
// rolls to 82, the meter fills, the decision turns from Waiting to Apply.
// Hold. Clearing the field (its x) is the seen cause that empties the card.
//
// Real strings: the pasted role, the button, the score and the decision.

const T = {
  ko: { placeholder: '채용 공고 붙여넣기', role: '디지털 헬스케어 PM', analyze: '적합도 분석', analyzing: '분석 중', analyzed: '분석 완료', waiting: '대기', apply: '지원 추천' },
  en: { placeholder: 'Paste a job post', role: 'Digital Health PM', analyze: 'Analyze fit', analyzing: 'Analyzing', analyzed: 'Analyzed', waiting: 'Waiting', apply: 'Apply' },
} as const

type Btn = 'idle' | 'pending' | 'done'
type S = { focus: boolean; jd: boolean; btn: Btn; result: boolean; score: number }

const initial: S = { focus: false, jd: false, btn: 'idle', result: false, score: 0 }
const POSTER: S = { focus: false, jd: true, btn: 'done', result: true, score: 82 }

const REST = { x: 196, y: 176 }

async function script(a: Act<S>) {
  await a.wait(700)

  // 1. Paste the posting into the empty field
  a.mark('paste')
  await a.move({ at: 'jd', x: 0.5, y: 0.7 })
  await a.click()
  await a.set({ focus: true })
  await a.wait(250)
  await a.key('cmd+v')
  await a.set({ jd: true })
  await a.wait(800)

  // 2. Analyze: the button goes pending on itself
  a.mark('analyze')
  await a.move({ at: 'analyze', x: 0.85, y: 0.6 })
  await a.click()
  await a.set({ focus: false, btn: 'pending' })
  await a.move('rest')
  await a.wait(1200)

  // 3. The card resolves: score and meter, then the decision
  a.mark('result')
  await a.set({ btn: 'done', result: true, score: 82 })
  await a.wait(2400)

  // 4. Clear the field: the seen cause that empties the card
  a.mark('clear')
  await a.move({ at: 'clear', x: 0.5, y: 0.5 })
  await a.click()
  await a.set({ jd: false, result: false, btn: 'idle' })
  await a.move('rest')
  await a.wait(500)
  await a.snap({ score: 0 })
  await a.wait(300)
}

export function CareerCopilotCard({ lang = 'ko' }: { lang?: Lang }) {
  const t = T[lang]
  return (
    <Stage<S>
      width={400}
      height={200}
      initial={initial}
      poster={POSTER}
      script={script}
      accent="#e8604c"
      keys="bottom-left"
      cursor={{ at: REST }}
      className="ccc"
    >
      {(s) => (
        <>
          <div className="ccc-mask">
            <Window url="ai-career-decision-copilot.vercel.app" urlShape="pill" className="ccc-win">
              <div className="ccc-body">
                <div className="ccc-field" data-target="jd" data-cursor="ibeam" data-focus={s.focus || undefined}>
                  <div className="ccc-layer ccc-placeholder" data-on={!s.jd || undefined}>
                    {t.placeholder}
                  </div>
                  <div className="ccc-layer ccc-pasted" data-on={s.jd || undefined}>
                    <div className="ccc-role">{t.role}</div>
                    <Bar w={104} h={5} tone={2} />
                  </div>
                  <span className="ccc-clear" data-target="clear" data-cursor="pointer" data-on={s.jd || undefined}>
                    <X size={10} strokeWidth={2.5} />
                  </span>
                </div>

                <div className="ccc-actions">
                  {/* The label changes on the same button; the spinner opens its own slot */}
                  <Button variant="primary" className="ccc-analyze" data-target="analyze" icon={s.btn === 'pending' ? <Spinner size={10} /> : undefined}>
                    <Roll variant="fade">{s.btn === 'idle' ? t.analyze : s.btn === 'pending' ? t.analyzing : t.analyzed}</Roll>
                  </Button>
                  <span className="ccc-file">
                    <FileText size={12} strokeWidth={1.75} />
                    <Bar w={40} h={5} tone={2} />
                  </span>
                </div>

                {/* Earlier analyses, quiet: they run on into the fade */}
                <div className="ccc-history">
                  {[120, 96].map((w, i) => (
                    <div key={i} className="ccc-history-row">
                      <Bar w={w} h={5} tone={2} />
                      <Bar w={28} h={5} tone={1} />
                    </div>
                  ))}
                </div>
              </div>
            </Window>
          </div>

          <div className="ccc-card">
            <div className="ccc-head">
              <span className="ccc-label">Fit Score</span>
              <Badge tone={s.result ? 'success' : 'neutral'} className="ccc-decision">
                <Roll variant="fade">{s.result ? t.apply : t.waiting}</Roll>
              </Badge>
            </div>
            <div className="ccc-score">
              <States
                value={s.result ? 'score' : 'empty'}
                align="start"
                states={{
                  empty: <span className="ccc-num ccc-num--empty">—</span>,
                  score: (
                    <span className="ccc-num">
                      <Count value={s.score} duration={900} />
                      <span className="ccc-of">/100</span>
                    </span>
                  ),
                }}
              />
            </div>
            <Meter value={s.result ? s.score / 100 : 0} className="ccc-meter" />
          </div>

          <span data-target="rest" style={{ position: 'absolute', left: REST.x, top: REST.y }} />
        </>
      )}
    </Stage>
  )
}

// The card thumbnail, in the site's current language
export default function CareerCopilotCardLocalized() {
  const { lang } = useLang()
  return <CareerCopilotCard lang={lang} />
}
