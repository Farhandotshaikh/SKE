// src/pages/institution/ExamPrep.jsx
import { useOutletContext } from 'react-router-dom'
import { ArrowRight, FileDown } from 'lucide-react'
import Crumbs from '../../components/institution/Crumbs'
import ApplyCTA from '../../components/ApplyCTA'
import Reveal from '../../components/Reveal'
import PageHero from '../../components/PageHero'
import { ICONS } from '../../components/sections/icons'
import { img } from '../../data/site'

/* ---------- Shared pieces ---------- */

function Heading({ line1, line2, dark = false }) {
  return (
    <h2 className="text-[clamp(32px,2.8vw,40px)] leading-[1.2]">
      <b className={`block font-semibold ${dark ? 'text-white' : 'text-primary'}`}>{line1}</b>
      {line2 && (
        <i className={`block font-light italic ${dark ? 'text-accent' : 'text-slate'}`}>{line2}</i>
      )}
    </h2>
  )
}

/* ---------- Sections ---------- */

function ExamsCovered({ exams }) {
  if (!exams?.length) return null
  return (
    <section id="exams" className="scroll-mt-[108px] bg-white py-16 lg:py-24">
      <div className="wrap">
        <Reveal>
          <Heading line1="Exams" line2="We Cover." />
        </Reveal>

        <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {exams.map((e, i) => {
            const Icon = ICONS[e.icon] ?? ICONS.target
            return (
              <Reveal
                key={`${e.title}-${i}`}
                delay={i * 0.07}
                className="flex gap-[18px] border border-line bg-white p-7"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center bg-[#ecebf6] text-primary">
                  <Icon size={17} strokeWidth={1.7} />
                </span>
                <div>
                  <h3 className="font-display text-[16px] font-medium leading-tight text-[#0b0b1e]">{e.title}</h3>
                  <p className="mb-0 mt-3 text-[13px] leading-[20px] text-text2">{e.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function TestingAssessment({ assessment }) {
  if (!assessment?.length) return null
  return (
    <section id="assessment" className="scroll-mt-[108px] bg-primary py-16 text-white lg:py-24">
      <div className="wrap">
        <Reveal>
          <Heading line1="Testing" line2="& Assessment." dark />
        </Reveal>

        <div className="mt-11 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {assessment.map((a, i) => {
            const Icon = ICONS[a.icon] ?? ICONS.target
            return (
              <Reveal
                key={`${a.title}-${i}`}
                delay={i * 0.07}
                className="flex gap-[18px] border border-white/20 bg-white/10 p-7"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center bg-accent text-primary">
                  <Icon size={17} strokeWidth={1.7} />
                </span>
                <div>
                  <h3 className="font-display text-[16px] font-medium leading-tight">{a.title}</h3>
                  <p className="mb-0 mt-3 text-[13px] leading-[20px] text-white/80">{a.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Resources({ resources, note }) {
  if (!resources?.length) return null
  return (
    <section id="resources" className="scroll-mt-[108px] bg-white py-16 lg:py-24">
      <div className="wrap">
        <Reveal>
          <Heading line1="Resources." />
          {note && <p className="mb-0 mt-4 text-[13.5px] text-text2">{note}</p>}
        </Reveal>

        <div className="mt-11">
          {resources.map((r, i) => (
            <Reveal
              key={`${r.title}-${i}`}
              delay={i * 0.06}
              className="flex items-center justify-between gap-4 border-b border-line py-4"
            >
              <div className="flex items-center gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center bg-[#ecebf6] text-primary">
                  <FileDown size={17} strokeWidth={1.7} />
                </span>
                <div>
                  <h3 className="text-[16px] font-medium leading-tight text-[#0b0b1e]">{r.title}</h3>
                  <div className="mt-1 text-[9px] font-medium uppercase tracking-[0.12em] text-muted">
                    {r.type || 'PDF'}
                  </div>
                </div>
              </div>

              {r.file && (
                <a
                  href={r.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="group flex shrink-0 items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-primary"
                >
                  Download
                  <ArrowRight size={13} strokeWidth={2.2} className="transition-transform group-hover:translate-x-1" />
                </a>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Page ---------- */

export default function ExamPrep() {
  const inst = useOutletContext()
  const ep = inst.examPrep

  // Safety net if a data file has no `examPrep` block yet
  if (!ep) return null

  const hero = inst.examPrepHero

  return (
    <>
      <PageHero
        image={hero?.image || img.arcade}
        overlay="linear-gradient(90deg, rgba(57,49,133,0.9) 0%, rgba(57,49,133,0.62) 55%, rgba(38,31,115,0.38) 100%)"
        line1={hero?.line1 ?? 'Exam'}
        line2={hero?.line2 ?? 'Preparation'}
        className="min-h-[420px] lg:h-[441px]"
      >
        {hero?.text && (
          <p className="mb-0 mt-7 max-w-[500px] font-display text-[18px] font-light italic leading-[1.6] text-white/90">
            {hero.text}
          </p>
        )}
      </PageHero>

      <Crumbs inst={inst} current="COMPETITIVE EXAMS PREP" />

      <ExamsCovered exams={ep.exams} />
      <TestingAssessment assessment={ep.assessment} />
      <Resources resources={ep.resources} note={ep.resourcesNote} />

      <ApplyCTA />
    </>
  )
}