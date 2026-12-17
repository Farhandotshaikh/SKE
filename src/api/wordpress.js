
const API_URL =
    'https://public-api.wordpress.com/wp/v2/sites/skesociety.wordpress.com'

// Institution category IDs
const INSTITUTION_CATEGORY_IDS = {
    'gss-college': 106822068,
    'gss-puc': 794366441,
    'rpd-degree': 794366951,
    'rpd-puc': 794366992,
    'bca-chandgad': 794367045,
}

// Academic resource category IDs
const RESOURCE_CATEGORY_IDS = [
    15350,      // Syllabus
    1732005,    // Time Tables
    145701,     // Academic Calendar
    598687049,  // MQPs
]

// --------------------------------------------------
// NEWS & EVENTS
// --------------------------------------------------

export async function getPosts(page = 1, perPage = 6) {
    const url = `${API_URL}/posts?per_page=${perPage}&page=${page}&categories_exclude=3263,122628,15350,1732005,145701,598687049&_embed`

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

// --------------------------------------------------
// SINGLE NEWS POST
// --------------------------------------------------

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

// --------------------------------------------------
// GALLERY ALBUMS
// --------------------------------------------------

export async function getGalleryAlbums() {
    const response = await fetch(
        `${API_URL}/posts?categories=3263&per_page=100&_embed`
    )

    if (!response.ok) {
        throw new Error('Failed to fetch gallery albums')
    }

    const posts = await response.json()

    return posts.map((post) => {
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

        const featuredImage =
            post._embedded?.['wp:featuredmedia']?.[0]?.source_url || ''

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

// --------------------------------------------------
// HELPERS FOR ACADEMIC RESOURCES
// --------------------------------------------------

function docTitle(title) {
    const doc = new DOMParser().parseFromString(title, 'text/html')
    return doc.body.textContent.trim()
}

function getCodeLines(doc) {
    const lines = Array.from(
        doc.querySelectorAll('.cm-line')
    )
        .map((line) => line.textContent.trim())
        .filter(Boolean)

    if (lines.length) return lines

    return (
        doc.querySelector('pre')?.textContent ||
        doc.body.textContent ||
        ''
    )
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
}

// --------------------------------------------------
// ACADEMIC RESOURCES - INSTITUTION WISE
// --------------------------------------------------

export async function getAcademicResources(institutionSlug) {
    const institutionId =
        INSTITUTION_CATEGORY_IDS[institutionSlug]

    if (!institutionId) {
        throw new Error(
            `Unknown institution: ${institutionSlug}`
        )
    }

    const url = `${API_URL}/posts?categories=${RESOURCE_CATEGORY_IDS.join(',')}&category_relation=OR&per_page=100&_embed`

    const response = await fetch(url)

    if (!response.ok) {
        throw new Error('Failed to fetch academic resources')
    }

    const allPosts = await response.json()

    // Only keep posts assigned to this institution
    const posts = allPosts.filter((post) =>
        post.categories?.includes(institutionId)
    )

    const resources = {
        syllabus: [],
        semesters: [],
        timetable: null,
        calendar: [],
        calendarFile: '',
        questionPapers: [],
        syllabusNote: 'Select your programme and semester to download.',
    }

    const days = [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
    ]

    posts.forEach((post) => {
        const parser = new DOMParser()
        const doc = parser.parseFromString(
            post.content.rendered,
            'text/html'
        )

        const categories =
            post._embedded?.['wp:term']?.flat() || []

        const category = categories.find((cat) =>
            [
                'syllabus',
                'time-tables',
                'academic-calendar',
                'mqps',
            ].includes(cat.slug)
        )

        if (!category) return

        const pdfLink = Array.from(
            doc.querySelectorAll('a[href]')
        ).find((a) => /\.pdf([?#]|$)/i.test(a.href))

        const title = docTitle(post.title.rendered)

        const item = {
            id: post.id,
            slug: post.slug,
            title,
            content: post.content.rendered,
            date: post.date,
            file: pdfLink?.href || '',
            type: 'PDF',
        }

        // ------------------------------------------
        // SYLLABUS
        // ------------------------------------------

        if (category.slug === 'syllabus') {
            const semesterMatch = title.match(
                /semester\s*\d+/i
            )

            resources.syllabus.push({
                ...item,
                semester: semesterMatch
                    ? semesterMatch[0].replace(/\s+/g, ' ')
                    : 'Other',
            })
        }

        // ------------------------------------------
        // TIME TABLE
        // ------------------------------------------

        if (category.slug === 'time-tables') {
            const lines = getCodeLines(doc)

            const columnsLine = lines.find((line) =>
                /^Columns:/i.test(line)
            )

            const columns = columnsLine
                ? columnsLine
                      .replace(/^Columns:\s*/i, '')
                      .split(',')
                      .map((value) => value.trim())
                : []

            const rows = lines
                .map((line) => {
                    const match = line.match(
                        /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\s*:\s*(.+)$/i
                    )

                    if (!match) return null

                    const day = days.find(
                        (value) =>
                            value.toLowerCase() ===
                            match[1].toLowerCase()
                    )

                    return {
                        day,
                        slots: match[2]
                            .split(',')
                            .map((value) => value.trim()),
                    }
                })
                .filter(Boolean)

            // Current timetable UI supports one table
            // per institution.
            if (!resources.timetable && (columns.length || rows.length)) {
                resources.timetable = {
                    title,
                    columns,
                    rows,
                }
            }
        }

        // ------------------------------------------
        // ACADEMIC CALENDAR
        // ------------------------------------------

        if (category.slug === 'academic-calendar') {
            const lines = getCodeLines(doc)

            const dateLine = lines.find((line) =>
                /^Date:/i.test(line)
            )

            const categoryLine = lines.find((line) =>
                /^Category:/i.test(line)
            )

            const dateMatch = dateLine?.match(
                /^Date:\s*(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/i
            )

            if (dateMatch) {
                const day = dateMatch[1].padStart(2, '0')
                const monthName = dateMatch[2]
                const year = dateMatch[3]

                const month = new Date(
                    `${monthName} 1, 2000`
                ).toLocaleString('en-US', {
                    month: 'short',
                })

                resources.calendar.push({
                    ...item,
                    day,
                    month,
                    title,
                    category: categoryLine
                        ? categoryLine.replace(
                              /^Category:\s*/i,
                              ''
                          ).trim()
                        : 'Academic',
                    date: `${day} ${monthName} ${year}`,
                })
            }
        }

        // ------------------------------------------
        // QUESTION PAPERS / MQPs
        // ------------------------------------------

        if (category.slug === 'mqps') {
            resources.questionPapers.push(item)
        }
    })

    // Generate semester filter options
    resources.semesters = [
        ...new Set(
            resources.syllabus
                .map((item) => item.semester)
                .filter((semester) => semester !== 'Other')
        ),
    ]

    // Sort calendar events by date
    resources.calendar.sort((a, b) => {
        const dateA = new Date(a.date)
        const dateB = new Date(b.date)
        return dateA - dateB
    })

    return resources
}
