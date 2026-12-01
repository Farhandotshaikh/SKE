// src/pages/institution/AcademicResources.jsx
import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { ArrowRight, FileDown } from 'lucide-react'
import Crumbs from '../../components/institution/Crumbs'
import ApplyCTA from '../../components/ApplyCTA'
import Reveal from '../../components/Reveal'
import PageHero from '../../components/PageHero'
import EventList from '../../components/sections/EventList'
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

// One download row, used by Syllabus and Model Question Papers
function FileRow({ item, delay = 0 }) {
  return (
    <Reveal delay={delay} className="flex items-center justify-between gap-4 border-b border-line py-4">
      <div className="flex items-center gap-4">
        <span className="grid h-10 w-10 shrink-0 place-items-center bg-[#ecebf6] text-primary">
          <FileDown size={17} strokeWidth={1.7} />
        </span>
        <div>
          <h3 className="text-[16px] font-medium leading-tight text-[#0b0b1e]">{item.title}</h3>
          <div className="mt-1 text-[9px] font-medium uppercase tracking-[0.12em] text-muted">
            {item.type || 'PDF'}
          </div>
        </div>
      </div>

      {item.file && (
        <a
          href={item.file}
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
  )
}

/* ---------- Sections ---------- */

function Syllabus({ syllabus, semesters, note }) {
  const [active, setActive] = useState('All')
  if (!syllabus?.length) return null

  const chips = ['All', ...(semesters ?? [])]
  const shown = active === 'All' ? syllabus : syllabus.filter((s) => s.semester === active)

  return (
    <section id="syllabus" className="scroll-mt-[108px] bg-white py-16 lg:py-24">
      <div className="wrap">
        <Reveal>
          <Heading line1="Syllabus." />
          {note && <p className="mb-0 mt-4 text-[13.5px] text-text2">{note}</p>}
        </Reveal>

        {chips.length > 1 && (
          <div className="mt-9 flex flex-wrap gap-3">
            {chips.map((c) => {
              const on = c === active
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setActive(c)}
                  aria-pressed={on}
                  className={`rounded-full border px-4 py-[9px] text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors ${
                    on
                      ? 'border-primary bg-primary text-white'
                      : 'border-line bg-white text-[#0b0b1e] hover:border-primary hover:text-primary'
                  }`}
                >
                  {c}
                </button>
              )
            })}
          </div>
        )}

        {shown.length ? (
          // key remounts the list on every filter change so the reveal animations replay
          <div key={active} className="mt-10">
            {shown.map((s, i) => (
              <FileRow key={`${s.title}-${i}`} item={s} delay={i * 0.05} />
            ))}
          </div>
        ) : (
          <p className="mt-10 text-[14px] text-text2">Nothing here yet.</p>
        )}
      </div>
    </section>
  )
}

function Timetable({ timetable }) {
  if (!timetable?.rows?.length) return null
  const { columns = [], rows } = timetable
  return (
    <section id="timetable" className="scroll-mt-[108px] bg-surface py-16 lg:py-24">
      <div className="wrap">
        <Reveal>
          <Heading line1="Time" line2="Tables." />
        </Reveal>

        <Reveal delay={0.08} className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="bg-primary">
                <th className="px-5 py-[15px] text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                  Day
                </th>
                {columns.map((c) => (
                  <th
                    key={c}
                    className="px-5 py-[15px] text-[10px] font-bold uppercase tracking-[0.12em] text-white"
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.day} className="border-b border-line bg-white">
                  <td className="px-5 py-[17px] text-[14px] text-[#0b0b1e]">{r.day}</td>
                  {r.slots.map((s, i) => (
                    <td key={i} className="px-5 py-[17px] text-[14px] text-[#0b0b1e]">
                      {s}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  )
}

function AcademicCalendar({ calendar, file }) {
  if (!calendar?.length) return null
  // EventList shows a small grey label under each title; here it carries the category
  const events = calendar.map((c) => ({ ...c, venue: c.category }))
  return (
    <section id="calendar" className="scroll-mt-[108px] bg-white py-16 lg:py-24">
      <div className="wrap">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <Heading line1="Academic" line2="Calendar." />
          {file && (
            <a
              href={file}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="group flex items-center gap-2 pb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-primary"
            >
              Download calendar
              <ArrowRight size={13} strokeWidth={2.2} className="transition-transform group-hover:translate-x-1" />
            </a>
          )}
        </Reveal>

        <div className="mt-11">
          <EventList events={events} />
        </div>
      </div>
    </section>
  )
}

function QuestionPapers({ papers }) {
  if (!papers?.length) return null
  return (
    <section id="question-papers" className="scroll-mt-[108px] bg-surface py-16 lg:py-24">
      <div className="wrap">
        <Reveal>
          <Heading line1="Model Question" line2="Papers." />
        </Reveal>

        <div className="mt-11">
          {papers.map((p, i) => (
            <FileRow key={`${p.title}-${i}`} item={p} delay={i * 0.06} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Page ---------- */

export default function AcademicResources() {
  const inst = useOutletContext()
  const ar = inst.academicResources

  // Safety net if a data file has no `academicResources` block yet
  if (!ar) return null

  const hero = inst.academicResourcesHero

  return (
    <>
      <PageHero
        image={hero?.image || img.arcade}
        overlay="linear-gradient(90deg, rgba(57,49,133,0.9) 0%, rgba(57,49,133,0.62) 55%, rgba(38,31,115,0.38) 100%)"
        line1={hero?.line1 ?? 'Academic'}
        line2={hero?.line2 ?? 'Resources'}
        className="min-h-[420px] lg:h-[441px]"
      >
        {hero?.text && (
          <p className="mb-0 mt-7 max-w-[500px] font-display text-[18px] font-light italic leading-[1.6] text-white/90">
            {hero.text}
          </p>
        )}
      </PageHero>

      <Crumbs inst={inst} current="Academic Resources" />

      <Syllabus syllabus={ar.syllabus} semesters={ar.semesters} note={ar.syllabusNote} />
      <Timetable timetable={ar.timetable} />
      <AcademicCalendar calendar={ar.calendar} file={ar.calendarFile} />
      <QuestionPapers papers={ar.questionPapers} />

      <ApplyCTA />
    </>
  )
}