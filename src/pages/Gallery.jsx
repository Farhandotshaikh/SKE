// src/pages/Gallery.jsx
import { useState, useEffect } from 'react'
import { getGalleryAlbums } from '../api/wordpress'
import { Link } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'
import ApplyCTA from '../components/ApplyCTA'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import { img } from '../data/site'

/* ---------- Content ---------- */

const PAGE_SIZE = 9

// Filter chips ("All" is added automatically)
const filters = ['GSS College', 'GSS PUC', 'RPD Degree', 'RPD PUC', 'BCA Chandgad', 'Schools']

// category: the chip(s) the album appears under. A string or an array of strings.
//           Leave it empty for society-wide albums that should only show under "All".
// label:    the amber text on the tile, before the photo count
// photos:   the number shown as "00 PHOTOS"
// image:    cover photo path; empty falls back to a default image
// link:     optional; makes the tile clickable (internal path or full URL)
const albums = [
  { title: 'Meraki', label: 'GSS PUC', category: 'GSS PUC', photos: 0, image: '', link: '' },
  { title: 'Srujan 2026', label: 'GSS College', category: 'GSS College', photos: 0, image: '', link: '' },
  { title: 'Milan', label: 'SKE Society', category: '', photos: 0, image: '', link: '' },
  { title: 'Heritage Campus', label: 'SKE Society', category: '', photos: 0, image: '', link: '' },
  { title: 'Library', label: 'RPD Degree', category: 'RPD Degree', photos: 0, image: '', link: '' },
  { title: 'Laboratories', label: 'GSS College', category: 'GSS College', photos: 0, image: '', link: '' },
  { title: 'Auditorium', label: 'SKE Society', category: '', photos: 0, image: '', link: '' },
  { title: 'Sports', label: 'All Campuses', category: '', photos: 0, image: '', link: '' },
  { title: 'Gardens', label: 'SKE Society', category: '', photos: 0, image: '', link: '' },
  // ...add more; the Load more button reveals them 9 at a time
]

/* ---------- Pieces ---------- */

function AlbumTile({ album }) {
  const body = (
    <>
      <img
        src={album.image || img.arcade}
        alt={album.title}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#3a3187]/90 via-[#3a3187]/10 to-transparent" />
      <div className="absolute bottom-5 left-5 right-5">
        <p className="font-display text-[18px] leading-tight text-white">{album.title}</p>
        <p className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-accent">
          {album.label} · {String(album.photos ?? 0).padStart(2, '0')} photos
        </p>
      </div>
    </>
  )

  const cls = 'group relative block h-[300px] overflow-hidden'
  if (!album.link) return <div className={cls}>{body}</div>
  if (/^https?:\/\//.test(album.link)) {
    return (
      <a href={album.link} target="_blank" rel="noopener noreferrer" className={cls}>
        {body}
      </a>
    )
  }
  return (
    <Link to={album.link} className={cls}>
      {body}
    </Link>
  )
}

/* ---------- Page ---------- */

export default function Gallery() {
  const [active, setActive] = useState('All')
  const [visible, setVisible] = useState(PAGE_SIZE)
  const [albums, setAlbums] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchAlbums = async () => {
      try {
        setLoading(true)
        const data = await getGalleryAlbums()
        setAlbums(data)
      } catch (err) {
        console.error('Gallery fetch error:', err)
        setError('Unable to load gallery. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    fetchAlbums()
  }, [])

  const chips = ['All', ...filters]
  const matching =
    active === 'All' ? albums : albums.filter((a) => [].concat(a.category ?? []).includes(active))
  const shown = matching.slice(0, visible)

  const select = (c) => {
    setActive(c)
    setVisible(PAGE_SIZE) // start from the first page again on every filter change
  }

  return (
    <>
      <PageHero
        image={img.arcade}
        overlay="linear-gradient(90deg, rgba(57,49,133,0.9) 0%, rgba(57,49,133,0.62) 55%, rgba(38,31,115,0.38) 100%)"
        line1="Photo"
        line2="Gallery"
        className="min-h-[420px] lg:h-[441px]"
      >
        <p className="mb-0 mt-7 max-w-[500px] font-display text-[18px] font-light italic leading-[1.6] text-white/90">
          Moments from across the Society's campuses.
        </p>
      </PageHero>
      <Breadcrumb current="Gallery" />

      <section className="bg-white py-14 lg:py-16">
        <div className="wrap">
          <div className="flex flex-wrap gap-3">
            {chips.map((c) => {
              const on = c === active
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => select(c)}
                  aria-pressed={on}
                  className={`rounded-full border px-4 py-[9px] text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors ${on
                    ? 'border-primary bg-primary text-white'
                    : 'border-line bg-white text-[#0b0b1e] hover:border-primary hover:text-primary'
                    }`}
                >
                  {c}
                </button>
              )
            })}
          </div>


          {loading ? (
            <p className="mt-10 text-[14px] text-text2">
              Loading gallery...
            </p>
          ) : error ? (
            <p className="mt-10 text-[14px] text-text2">
              {error}
            </p>
          ) : shown.length ? (
            <>
              {/* key remounts the grid on a filter change */}
              <div key={active} className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {shown.map((a, i) => (
                  <Reveal key={`${a.id}-${i}`} delay={(i % PAGE_SIZE) * 0.05}>
                    <AlbumTile album={a} />
                  </Reveal>
                ))}
              </div>

              {matching.length > visible && (
                <div className="mt-12 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setVisible((v) => v + PAGE_SIZE)}
                    className="border border-line bg-white px-8 py-[15px] text-[10px] font-bold uppercase tracking-[0.14em] text-primary transition-colors hover:border-primary"
                  >
                    Load more
                  </button>
                </div>
              )}
            </>
          ) : (
            <p className="mt-10 text-[14px] text-text2">
              No albums here yet.
            </p>
          )}

        </div>
      </section>

      <ApplyCTA />
    </>
  )
}