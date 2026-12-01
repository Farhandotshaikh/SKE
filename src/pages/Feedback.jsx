// src/pages/Feedback.jsx
import { ArrowRight } from 'lucide-react'
import Breadcrumb from '../components/Breadcrumb'
import ApplyCTA from '../components/ApplyCTA'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import { ICONS } from '../components/sections/icons'
import { img } from '../data/site'

/* ---------- Content ---------- */

const formsNote = 'Each form opens in Google Forms and takes a few minutes.'

// link: the Google Form URL. An empty link hides that row's "Open form" button.
const forms = [
  { icon: 'users', title: 'Student feedback', link: 'd' },
  { icon: 'award', title: 'Alumni feedback', link: 'd' },
  { icon: 'briefcase', title: 'Employer feedback', link: 'd' },
  { icon: 'presentation', title: 'Teacher feedback', link: 'd' },
]

// The 01, 02, 03 numbers are generated from the order
const steps = [
  { title: 'You respond', text: 'Fill in the form for your role.' },
  { title: 'We review', text: 'Responses go to the relevant institution.' },
  { title: 'We improve', text: 'Feedback informs academic and campus decisions.' },
]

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

function ChooseForm() {
  return (
    <section id="forms" className="scroll-mt-[108px] bg-white py-16 lg:py-24">
      <div className="wrap">
        <Reveal>
          <Heading line1="Choose" line2="Your Form." />
          {formsNote && <p className="mb-0 mt-4 text-[13.5px] text-text2">{formsNote}</p>}
        </Reveal>

        <div className="mt-11">
          {forms.map((f, i) => {
            const Icon = ICONS[f.icon] ?? ICONS.users
            return (
              <Reveal
                key={f.title}
                delay={i * 0.06}
                className="flex items-center justify-between gap-4 border-b border-line py-4"
              >
                <div className="flex items-center gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center bg-[#ecebf6] text-primary">
                    <Icon size={17} strokeWidth={1.7} />
                  </span>
                  <div>
                    <h3 className="text-[16px] font-medium leading-tight text-[#0b0b1e]">{f.title}</h3>
                    <div className="mt-1 text-[9px] font-medium uppercase tracking-[0.12em] text-muted">
                      Google Form
                    </div>
                  </div>
                </div>

                {f.link && (
                  <a
                    href={f.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex shrink-0 items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-primary"
                  >
                    Open form
                    <ArrowRight size={13} strokeWidth={2.2} className="transition-transform group-hover:translate-x-1" />
                  </a>
                )}
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function HowWeUseIt() {
  return (
    <section id="how" className="scroll-mt-[108px] bg-surface py-16 lg:py-24">
      <div className="wrap">
        <Reveal>
          <Heading line1="How We" line2="Use It." />
        </Reveal>

        <div className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.07} className="border-t-2 border-accent pt-6">
              <div className="font-display text-[32px] font-semibold leading-none text-primary">
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="mt-4 font-display text-[16px] font-medium leading-tight text-[#0b0b1e]">{s.title}</h3>
              <p className="mb-0 mt-2 text-[13px] leading-[1.5] text-text2">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Page ---------- */

export default function Feedback() {
  return (
    <>
      <PageHero
        image={img.arcade}
        overlay="linear-gradient(90deg, rgba(57,49,133,0.9) 0%, rgba(57,49,133,0.62) 55%, rgba(38,31,115,0.38) 100%)"
        line1="Share Your"
        line2="Feedback"
        className="min-h-[420px] lg:h-[441px]"
      >
        <p className="mb-0 mt-7 max-w-[500px] font-display text-[18px] font-light italic leading-[1.6] text-white/90">
          Your voice helps the Society's institutions get better.
        </p>
      </PageHero>
      <Breadcrumb current="Feedback" />

      <ChooseForm />
      <HowWeUseIt />

      <ApplyCTA />
    </>
  )
}