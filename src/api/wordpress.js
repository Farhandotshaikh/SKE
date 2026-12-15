
const API_URL =
    'https://public-api.wordpress.com/wp/v2/sites/skesociety.wordpress.com'

export async function getPosts(page = 1, perPage = 6) {
    const url = `${API_URL}/posts?per_page=${perPage}&page=${page}&categories_exclude=3263&_embed`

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


export async function getGalleryAlbums() {
    const response = await fetch(
        `${API_URL}/posts?categories=3263&per_page=100&_embed`
    )

    if (!response.ok) {
        throw new Error('Failed to fetch gallery albums')
    }

    const posts = await response.json()

    return posts.map((post) => {
        // Extract images from the WordPress Gallery block
        const parser = new DOMParser()
        const doc = parser.parseFromString(
            post.content.rendered,
            'text/html'
        )

        const photos = Array.from(doc.querySelectorAll('figure img'))
            .map((img) =>
                img.getAttribute('src') ||
                img.getAttribute('data-src')
            )
            .filter(Boolean)

        // Get the featured image
        const featuredImage =
            post._embedded?.['wp:featuredmedia']?.[0]?.source_url || ''

        // Get institution category (excluding Gallery)
        const categories =
            post._embedded?.['wp:term']?.flat() || []

        const institution = categories.find(
            (cat) => cat.slug !== 'gallery'
        )

        return {
            id: post.id,
            slug: post.slug,
            title: post.title.rendered,
            label: institution?.name || '',
            category: institution?.name || '',
            image: featuredImage || photos[0] || '',
            photos: photos.length,
            images: photos,
            count: photos.length,
            link: `/gallery/${post.slug}`,
        }
    })
}


