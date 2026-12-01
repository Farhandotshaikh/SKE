// src/pages/institution/Guidance.jsx
import { useOutletContext } from 'react-router-dom'
import Crumbs from '../../components/institution/Crumbs'
import ApplyCTA from '../../components/ApplyCTA'
import Reveal from '../../components/Reveal'
import PageHero from '../../components/PageHero'
import { ICONS } from '../../components/sections/icons'
import { img } from '../../data/site'

/* ---------- Shared pieces ---------- */

function Heading({ line1, line2 }) {
  return (
    <h2 className="text-[clamp(32px,2.8vw,40px)] leading-[1.2]">
      <b className="block font-semibold text-primary">{line1}</b>
      {line2 && <i className="block font-light italic text-slate">{line2}</i>}
    </h2>
  )
}

/* ---------- Sections ---------- */

function HowWeSupport({ support }) {
  if (!support?.length) return null
  return (
    <section id="support" className="scroll-mt-[108px] bg-white py-16 lg:py-24">
      <div className="wrap">
        <Reveal>
          <Heading line1="How We" line2="Support You." />
        </Reveal>

        {/* 3 across on desktop; a last row with fewer cards stays left-aligned, as in the design */}
        <div className="mt-11 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {support.map((s, i) => {
            const Icon = ICONS[s.icon] ?? ICONS.award
            return (
              <Reveal
                key={`${s.title}-${i}`}
                delay={i * 0.07}
                className="flex gap-[18px] border border-line bg-white p-7"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center bg-[#ecebf6] text-primary">
                  <Icon size={17} strokeWidth={1.7} />
                </span>
                <div>
                  <h3 className="font-display text-[16px] font-medium leading-tight text-[#0b0b1e]">
                    {s.title}
                  </h3>
                  <p className="mb-0 mt-3 text-[13px] leading-[20px] text-text2">{s.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// Numbered steps with an amber top rule; 01, 02... come from the order
function GettingSupport({ process }) {
  if (!process?.length) return null
  return (
    <section id="process" className="scroll-mt-[108px] bg-surface py-16 lg:py-24">
      <div className="wrap">
        <Reveal>
          <Heading line1="Getting" line2="Support." />
        </Reveal>

        <div className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {process.map((p, i) => (
            <Reveal key={`${p.title}-${i}`} delay={i * 0.07} className="border-t-2 border-accent pt-6">
              <div className="font-display text-[32px] font-semibold leading-none text-primary">
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="mt-4 font-display text-[16px] font-medium leading-tight text-[#0b0b1e]">
                {p.title}
              </h3>
              <p className="mb-0 mt-2 text-[13px] leading-[1.5] text-text2">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Page ---------- */

export default function Guidance() {
  const inst = useOutletContext()
  const gd = inst.guidance

  // Safety net if a data file has no `guidance` block yet
  if (!gd) return null

  const hero = inst.guidanceHero

  return (
    <>
      <PageHero
        image={hero?.image || img.arcade}
        overlay="linear-gradient(90deg, rgba(57,49,133,0.9) 0%, rgba(57,49,133,0.62) 55%, rgba(38,31,115,0.38) 100%)"
        line1={hero?.line1 ?? 'Student'}
        line2={hero?.line2 ?? 'Guidance & Mentoring'}
        className="min-h-[420px] lg:h-[441px]"
      >
        {hero?.text && (
          <p className="mb-0 mt-7 max-w-[500px] font-display text-[18px] font-light italic leading-[1.6] text-white/90">
            {hero.text}
          </p>
        )}
      </PageHero>

      <Crumbs inst={inst} current="Student Guidance" />

      <HowWeSupport support={gd.support} />
      <GettingSupport process={gd.process} />

      <ApplyCTA />
    </>
  )
}