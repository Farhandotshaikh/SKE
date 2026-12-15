
const API_URL =
    'https://public-api.wordpress.com/wp/v2/sites/skesociety.wordpress.com'

export async function getPosts(page = 1, perPage = 6) {
    const url = `${API_URL}/posts?per_page=${perPage}&page=${page}&_embed`

    const response = await fetch(url)

    if (!response.ok) {
        throw new Error(`WordPress API error: ${response.status}`)
    }

    const posts = await response.json()

    const formattedPosts = posts.map((post) => {
        const terms = post._embedded?.['wp:term']?.flat() || []

        const categories = terms.filter(
            (term) => term.taxonomy === 'category'
        )

        const featuredImage =
            post._embedded?.['wp:featuredmedia']?.[0]?.source_url || null

        return {
            id: post.id,
            slug: post.slug,
            title: post.title.rendered,
            content: post.content.rendered,
            excerpt: post.excerpt.rendered,
            date: post.date,
            image: featuredImage,
            categories: categories.map((category) => ({
                id: category.id,
                name: category.name,
                slug: category.slug,
            })),
            link: post.link,
        }
    })
    return {
        posts: formattedPosts,
        totalPages: Number(
            response.headers.get('X-WP-TotalPages') || 1
        ),
    }
}


export async function getPostBySlug(slug) {
  const url = `${API_URL}/posts?slug=${encodeURIComponent(slug)}&_embed`

  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`WordPress API error: ${response.status}`)
  }

  const posts = await response.json()

  if (!posts.length) {
    return null
  }

  const post = posts[0]

  const terms = post._embedded?.['wp:term']?.flat() || []

  const categories = terms.filter(
    (term) => term.taxonomy === 'category'
  )

  const featuredImage =
    post._embedded?.['wp:featuredmedia']?.[0]?.source_url || null

  return {
    id: post.id,
    slug: post.slug,
    title: post.title.rendered,
    content: post.content.rendered,
    excerpt: post.excerpt.rendered,
    date: post.date,
    image: featuredImage,
    categories: categories.map((category) => ({
      id: category.id,
      name: category.name,
      slug: category.slug,
    })),
    link: post.link,
  }
}

