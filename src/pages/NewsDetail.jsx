
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getPostBySlug } from '../api/wordpress'
import PageHero from '../components/PageHero'

export default function NewsDetail() {
  const { slug } = useParams()

  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function fetchPost() {
      try {
        setLoading(true)
        setError('')

        const result = await getPostBySlug(slug)

        if (active) {
          if (!result) {
            setError('Article not found.')
          } else {
            setPost(result)
          }
        }
      } catch (err) {
        console.error('Article loading error:', err)

        if (active) {
          setError('Unable to load this article. Please try again later.')
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    fetchPost()

    return () => {
      active = false
    }
  }, [slug])

  const formattedDate = post
    ? new Date(post.date).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : ''

  if (loading) {
    return (
      <section className="wrap py-24 text-center">
        Loading article...
      </section>
    )
  }

  if (error || !post) {
    return (
      <section className="wrap py-24 text-center">
        <h1 className="text-3xl font-semibold text-primary">
          {error || 'Article not found.'}
        </h1>

        <Link
          to="/news-events"
          className="mt-6 inline-block text-primary underline"
        >
          Back to News & Events
        </Link>
      </section>
    )
  }

  return (
    <>
      <PageHero
        image={post.image || undefined}
        overlay="linear-gradient(90deg, rgba(57,49,133,0.9) 0%, rgba(57,49,133,0.62) 55%, rgba(38,31,115,0.38) 100%)"
        line1="News"
        line2="& Updates."
        className="min-h-[300px] lg:h-[350px]"
      >
        <p className="mt-5 font-display text-sm italic text-white/90">
          {post.categories.map((category) => category.name).join(' · ')}
        </p>
      </PageHero>

      <section className="bg-white py-12 lg:py-20">
        <div className="wrap mx-auto max-w-[900px]">

          <Link
            to="/news-events"
            className="mb-8 inline-block text-sm text-primary hover:underline"
          >
            ← Back to News & Events
          </Link>

          <div className="mb-5 flex flex-wrap items-center gap-4 border-b border-line pb-4">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              {post.categories[0]?.name || 'News'}
            </span>

            <span className="text-sm text-muted">
              {formattedDate}
            </span>
          </div>

          <h1
            className="mb-8 text-3xl font-semibold leading-tight text-primary md:text-5xl"
            dangerouslySetInnerHTML={{ __html: post.title }}
          />

          {post.image && (
            <img
              src={post.image}
              alt=""
              className="mb-10 aspect-[16/9] w-full object-cover"
            />
          )}

          <article
            className="news-content max-w-none text-[16px] leading-[1.9] text-ink"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

        </div>
      </section>
    </>
  )
}
