// src/pages/institution/Academics.jsx
import { useEffect, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { ArrowRight, X } from 'lucide-react'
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

// Overlay + panel. Closes on Escape, on a click outside the panel and on the X button.
function Modal({ onClose, label, maxWidth = 'max-w-[1000px]', children }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#1a1450]/60 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onClick={(e) => e.stopPropagation()}
        className={`relative my-auto w-full ${maxWidth} bg-white shadow-[0_24px_60px_rgba(20,15,80,0.3)]`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 z-10 text-[#0b0b1e] transition-colors hover:text-primary"
        >
          <X size={22} strokeWidth={1.8} />
        </button>
        {children}
      </div>
    </div>
  )
}

// Label / value rows with a bottom rule, used in both pop-ups
function DetailRows({ details }) {
  if (!details?.length) return null
  return (
    <div className="mt-6">
      {details.map((d) => (
        <div
          key={d.label}
          className="flex items-center justify-between gap-6 border-b border-line py-[13px] text-[14px]"
        >
          <span className="text-muted">{d.label}</span>
          <span className="text-right text-[#0b0b1e]">{d.value}</span>
        </div>
      ))}
    </div>
  )
}

const primaryBtn =
  'bg-primary px-6 py-[17px] text-[10px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#2d2670]'
const outlineBtn =
  'border border-line bg-white px-6 py-[16px] text-[10px] font-bold uppercase tracking-[0.14em] text-primary transition-colors hover:border-primary'

/* ---------- Pop-ups ---------- */

function ProgrammeModal({ programme: p, applyTo, onClose }) {
  return (
    <Modal onClose={onClose} label={p.title}>
      <div className="grid lg:grid-cols-[400px_1fr]">
        <img
          src={p.image || img.arcade}
          alt={p.title}
          className="hidden h-full min-h-[620px] w-full object-cover lg:block"
        />
        <div className="flex flex-col p-8 lg:p-10">
          <div className="text-[9px] font-bold uppercase tracking-[0.14em] text-primary">{p.category}</div>
          <h2 className="mb-0 mt-6 pr-8 font-display text-[clamp(26px,2.4vw,32px)] font-semibold leading-[1.2] text-[#0b0b1e]">
            {p.title}
          </h2>
          {p.description && (
            <p className="mb-0 mt-5 text-[14px] leading-[1.65] text-text2">{p.description}</p>
          )}

          <DetailRows details={p.details} />

          <div className="mt-auto flex flex-wrap gap-3 pt-10">
            {applyTo && (
              <Link to={applyTo} onClick={onClose} className={primaryBtn}>
                Apply now
              </Link>
            )}
            {p.syllabusFile && (
              <a href={p.syllabusFile} target="_blank" rel="noopener noreferrer" download className={outlineBtn}>
                Download syllabus
              </a>
            )}
          </div>
        </div>
      </div>
    </Modal>
  )
}

function CombinationModal({ combination: c, applyTo, onClose }) {
  return (
    <Modal onClose={onClose} label={c.name} maxWidth="max-w-[720px]">
      <div className="p-8 lg:p-10">
        <div className="text-[9px] font-bold uppercase tracking-[0.14em] text-primary">
          Course combination{c.programme ? ` · ${c.programme}` : ''}
        </div>
        <h2 className="mb-0 mt-6 pr-8 font-display text-[clamp(26px,2.4vw,32px)] font-semibold leading-[1.2] text-[#0b0b1e]">
          {c.name}
        </h2>
        {c.description && <p className="mb-0 mt-5 text-[14px] leading-[1.65] text-text2">{c.description}</p>}

        {c.subjects?.length > 0 && (
          <>
            <div className="mt-7 text-[10px] font-bold uppercase tracking-[0.14em] text-[#0b0b1e]">Subjects</div>
            <div className="mt-4 flex flex-wrap gap-3">
              {c.subjects.map((s, i) => (
                <span
                  key={`${s}-${i}`}
                  className="rounded-full border border-line px-4 py-[9px] text-[10px] font-semibold uppercase tracking-[0.1em] text-[#0b0b1e]"
                >
                  {s}
                </span>
              ))}
            </div>
          </>
        )}

        <DetailRows details={c.details} />

        <div className="flex flex-wrap gap-3 pt-8">
          {applyTo && (
            <Link to={applyTo} onClick={onClose} className={primaryBtn}>
              Apply now
            </Link>
          )}
          {c.syllabusFile && (
            <a href={c.syllabusFile} target="_blank" rel="noopener noreferrer" className={outlineBtn}>
              View syllabus
            </a>
          )}
        </div>
      </div>
    </Modal>
  )
}

/* ---------- Sections ---------- */

function ProgrammesOffered({ programmes, collegeName, onOpen }) {
  if (!programmes?.length) return null
  return (
    <section id="programmes" className="scroll-mt-[108px] bg-white py-16 lg:py-24">
      <div className="wrap">
        <Reveal>
          <Heading line1="Programmes" line2="Offered." />
        </Reveal>

        <div className="mt-11 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {programmes.map((p, i) => {
            const Icon = ICONS[p.icon] ?? ICONS.book
            return (
              <Reveal key={`${p.title}-${i}`} delay={i * 0.07}>
                <button
                  type="button"
                  onClick={() => onOpen(i)}
                  className="group flex h-full w-full flex-col text-left"
                >
                  <div className="relative">
                    <img
                      src={p.image || img.arcade}
                      alt={p.title}
                      className="aspect-[405/270] w-full object-cover"
                    />
                    <span className="absolute left-0 top-0 grid h-11 w-11 place-items-center bg-white text-primary">
                      <Icon size={17} strokeWidth={1.7} />
                    </span>
                  </div>

                  <div className="mt-6 flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.14em] text-muted">
                    <span className="h-[2px] w-3 bg-accent" />
                    {p.category}
                  </div>
                  <h3 className="mb-0 mt-3 font-display text-[22px] font-medium leading-tight text-[#0b0b1e]">
                    {p.title}
                  </h3>
                  <p className="mb-0 mt-3 text-[13.5px] leading-[1.6] text-text2">{p.text}</p>

                  <div className="mt-auto flex items-center justify-between border-t border-line pt-4">
                    <span className="mt-12 text-[9px] font-medium uppercase tracking-[0.14em] text-muted">
                      {collegeName}
                    </span>
                    <span className="mt-12 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                      Details
                      <ArrowRight size={13} strokeWidth={2.2} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </button>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function CourseCombinations({ combinations, note, onOpen }) {
  if (!combinations?.length) return null
  return (
    <section id="combinations" className="scroll-mt-[108px] bg-surface py-16 lg:py-24">
      <div className="wrap">
        <Reveal>
          <Heading line1="Course" line2="Combinations." />
          {note && <p className="mb-0 mt-4 text-[13.5px] text-text2">{note}</p>}
        </Reveal>

        <Reveal delay={0.08} className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="bg-primary">
                {['Combination', 'Subjects', 'Duration', 'Details'].map((h) => (
                  <th
                    key={h}
                    className="px-5 py-[15px] text-[10px] font-bold uppercase tracking-[0.12em] text-white"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {combinations.map((c, i) => (
                <tr key={`${c.name}-${i}`} className="border-b border-line bg-white">
                  <td className="px-5 py-[17px] text-[14px] text-[#0b0b1e]">{c.name}</td>
                  <td className="px-5 py-[17px] text-[14px] text-[#0b0b1e]">{c.subjects?.join(' · ')}</td>
                  <td className="px-5 py-[17px] text-[14px] text-[#0b0b1e]">{c.duration}</td>
                  <td className="px-5 py-[17px]">
                    <button
                      type="button"
                      onClick={() => onOpen(i)}
                      className="group flex items-center gap-2 text-[14px] font-medium text-primary"
                    >
                      View details
                      <ArrowRight size={13} strokeWidth={2.2} className="transition-transform group-hover:translate-x-1" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  )
}

function CertificateCourses({ certificates }) {
  if (!certificates?.length) return null
  return (
    <section id="certificates" className="scroll-mt-[108px] bg-white py-16 lg:py-24">
      <div className="wrap">
        <Reveal>
          <Heading line1="Certificate" line2="Courses." />
        </Reveal>

        <div className="mt-11 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificates.map((c, i) => {
            const Icon = ICONS[c.icon] ?? ICONS.award
            return (
              <Reveal
                key={`${c.title}-${i}`}
                delay={i * 0.07}
                className="flex gap-[18px] border border-line bg-white p-7"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center bg-[#ecebf6] text-primary">
                  <Icon size={17} strokeWidth={1.7} />
                </span>
                <div>
                  <h3 className="font-display text-[16px] font-medium leading-tight text-[#0b0b1e]">{c.title}</h3>
                  <p className="mb-0 mt-3 text-[13px] leading-[20px] text-text2">{c.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ExploreAcademics({ items, base, pages }) {
  if (!items?.length) return null
  return (
    <section id="explore" className="scroll-mt-[108px] bg-primary py-16 text-white lg:py-24">
      <div className="wrap">
        <Reveal>
          <Heading line1="Explore" line2="Academics." dark />
        </Reveal>

        <div className="mt-11 grid gap-6 md:grid-cols-2">
          {items.map((it, i) => {
            const Icon = ICONS[it.icon] ?? ICONS.book
            const linked = it.page && pages.includes(it.page)
            const cls = 'flex gap-[18px] border border-white/20 bg-white/10 p-7'
            const body = (
              <>
                <span className="grid h-10 w-10 shrink-0 place-items-center bg-accent text-primary">
                  <Icon size={17} strokeWidth={1.7} />
                </span>
                <div>
                  <h3 className="font-display text-[16px] font-medium leading-tight">{it.title}</h3>
                  <p className="mb-0 mt-3 text-[13px] leading-[20px] text-white/80">{it.text}</p>
                </div>
              </>
            )
            return (
              <Reveal key={`${it.title}-${i}`} delay={i * 0.07}>
                {linked ? (
                  <Link to={`${base}/${it.page}`} className={`${cls} transition-colors hover:bg-white/15`}>
                    {body}
                  </Link>
                ) : (
                  <div className={cls}>{body}</div>
                )}
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------- Page ---------- */

export default function Academics() {
  const inst = useOutletContext()
  const ac = inst.academics
  const [open, setOpen] = useState(null) // { type: 'programme' | 'combination', index }

  // Safety net if a data file has no `academics` block yet
  if (!ac) return null

  const base = `/institute/${inst.slug}`
  const hero = inst.academicsHero
  // Apply Now goes to the college's own Admissions page, and only when it is enabled
  const applyTo = inst.pages.includes('admissions') ? `${base}/admissions` : null
  const close = () => setOpen(null)

  const programme = open?.type === 'programme' ? ac.programmes?.[open.index] : null
  const combination = open?.type === 'combination' ? ac.combinations?.[open.index] : null

  return (
    <>
      <PageHero
        image={hero?.image || img.arcade}
        overlay="linear-gradient(90deg, rgba(57,49,133,0.9) 0%, rgba(57,49,133,0.62) 55%, rgba(38,31,115,0.38) 100%)"
        line1={hero?.line1 ?? 'Academics'}
        line2={hero?.line2}
        className="min-h-[420px] lg:h-[441px]"
      >
        {hero?.text && (
          <p className="mb-0 mt-7 max-w-[500px] font-display text-[18px] font-light italic leading-[1.6] text-white/90">
            {hero.text}
          </p>
        )}
      </PageHero>

      <Crumbs inst={inst} current="Academics" />

      <ProgrammesOffered
        programmes={ac.programmes}
        collegeName={inst.name.toUpperCase()}
        onOpen={(index) => setOpen({ type: 'programme', index })}
      />
      <CourseCombinations
        combinations={ac.combinations}
        note={ac.combinationsNote}
        onOpen={(index) => setOpen({ type: 'combination', index })}
      />
      <CertificateCourses certificates={ac.certificates} />
      <ExploreAcademics items={ac.explore} base={base} pages={inst.pages} />

      <ApplyCTA />

      {programme && <ProgrammeModal programme={programme} applyTo={applyTo} onClose={close} />}
      {combination && <CombinationModal combination={combination} applyTo={applyTo} onClose={close} />}
    </>
  )
}