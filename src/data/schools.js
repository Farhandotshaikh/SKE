import { img } from './site'

const defaults = {
  image: img.courtyard,
  about: 'Placeholder — the school’s history, classes offered and medium of instruction.',
  headmaster: {
    name: 'Headmaster Name',
    role: 'Headmaster',
    quote: 'Placeholder — a short statement from the Headmaster.',
    message: 'Placeholder — a message to students and parents.',
    photo: null,
  },
  facilities: 'Placeholder — library, laboratory and playground.',
  activities: 'Placeholder — clubs, sports and events.',
  contact: { address: '', phone: '', email: '' },
}

const school = (data) => ({
  ...defaults,
  ...data,
  headmaster: { ...defaults.headmaster, ...data.headmaster },
  contact: { ...defaults.contact, ...data.contact },
})

export const schools = [
  school({
    slug: 'thalakwadi-high-school',
    name: 'Thalakwadi High School',
    image: img.courtyard,                       // or '/images/schools/thalakwadi.jpg'
    about: [
      'Tilakwadi High School began with a request from a group of well-known teachers. In 1939, Adv. Vinayakrao Muzumdar and Adv. Lele responded by forming the Model Education Society, and on 12th June 1939 Tilakwadi High School opened its doors.',
      'It started as a boys\' school with Stds. I to V, which correspond to today\'s Stds. V to X. Balika Adarsh Vidyalaya, a girls\' school, had already been started next door. From the start the school served both language communities: Division \'A\' was taught in Marathi and Division \'B\' in Kannada. More than 160 students joined in the very first year, which showed how much the community wanted such a school.',
      'The school grew quickly. By 1943 it needed more space, so 8 new rooms were built, and the school kept going from strength to strength.',
      'By 1960 the school\'s needs had grown beyond what its management could provide, so they handed the school over to the S.K.E. Society. Dr. V. R. Ginde was appointed Chairman of the School Committee, and the school entered a period of renewal. More rooms were added, including a second floor, which today sits above Swadhyay Vidya Mandir. Classes V to VII, which had been closed for some years, were started again.',
      'Today Tilakwadi High School teaches more than 400 boys and girls from Std. VI to X in Marathi, carrying on a tradition of learning that began more than 85 years ago.'
    ],
    headmaster: {
      name: 'Headmaster Name',
      quote: 'A short statement from the Headmaster of Thalakwadi High School.',
      message: 'A message to students and parents of Thalakwadi High School.',
      photo: null,                              // e.g. '/images/headmaster-thalakwadi.jpg'
    },
    facilities: 'Thalakwadi High School: library, laboratory and playground.',
    activities: 'Thalakwadi High School: clubs, sports and events.',
    contact: {
      address: 'Thalakwadi, Belagavi, Karnataka',
      phone: '+91 00000 00000',
      email: 'thalakwadi@domain.org',
    },
  }),

  school({
    slug: 'swadhyay-vidyamandir-high-school',
    name: 'Swadhyay Vidyamandir High School',
    about: [
      'Swadhyay Vidya Mandir has a history going back more than eight decades. It was founded in 1945 by Shri Kashinath G. Warty, the retired headmaster of Tilakwadi High School. He believed that every student deserves a chance, including those whom other schools had labelled "difficult." He opened a Marathi-medium school for such boys from various schools, starting with around 60 students in Stds. VIII to X.',
      'The school first met at Gawli Wada, opposite Millennium Gardens in Tilakwadi, under the name Tutorial High School (Swadhyay Vidya Mandir). Its teaching was enriched by experienced teachers who joined after retiring from other schools and brought decades of knowledge and care to their new students. In 1946 the first batch, which included the Warty boys, completed their studies.',
      'In 1960 the Warty family moved to Bombay, and the school was handed over to the RSS. In 1964 the RSS passed it to the S.K.E. Society, which began a new chapter.',
      'The management decided that Tilakwadi High School would continue as a Marathi-medium school and that Swadhyay Vidya Mandir would become a Kannada-medium school. Both schools would teach boys and girls together.',
      'Today Swadhyay Vidya Mandir carries forward its founder\'s belief that every child, given patience and the right guidance, can succeed.'
    ],
    headmaster: {
      name: 'Headmaster Name',
      quote: 'A short statement from the Headmaster of Swadhyay Vidyamandir High School.',
      message: 'A message to students and parents of Swadhyay Vidyamandir High School.',
    },
    facilities: 'Swadhyay Vidyamandir High School: library, laboratory and playground.',
    activities: 'Swadhyay Vidyamandir High School: clubs, sports and events.',
    contact: {
      address: 'Address, Belagavi, Karnataka',
      phone: '+91 00000 00000',
      email: 'swadhyay@domain.org',
    },
  }),

  school({
    slug: 'shri-vaikunth-mukund-shanbhag-marathi-school',
    name: 'Shri Vaikunth Mukund Shanbhag Marathi School',
    about: [
      'Vaikunt Mukund Shanbhag Marathi School was started in 1990, when local families wanted good schools that teach in their own language. The Society started two schools that year, one teaching in Marathi and one in Kannada. This school carries the Marathi-medium side of that work.',
      'Generous donors made it possible to open the school as a self-financed school. They shared the Society\'s belief that learning in one\'s mother tongue builds deeper understanding and a stronger bond with one\'s heritage. The school offers a complete education from Kindergarten to Std. X, guiding students from their first lessons all the way to the end of secondary school.',
      'The school has become a valued part of the community. Together with its sister Kannada-medium school, it now teaches more than 1,000 students, a sign of the confidence families place in its teachers and its approach.',
      'In 2013 the Government granted aid to the schools, and 10 teachers across the two schools are now paid by the Government. This recognition has strengthened the school\'s footing, and its commitment to its students hasn\'t changed.',
      'The school still has the same aim it began with: good education rooted in the Marathi language. It helps students grow into capable, confident people who stay connected to where they come from.'
    ],
    headmaster: {
      name: 'Headmaster Name',
      quote: 'A short statement from the Headmaster of the Marathi School.',
      message: 'A message to students and parents of the Marathi School.',
    },
    facilities: 'Marathi School: library, laboratory and playground.',
    activities: 'Marathi School: clubs, sports and events.',
    contact: {
      address: 'Address, Belagavi, Karnataka',
      phone: '+91 00000 00000',
      email: 'marathi@domain.org',
    },
  }),

  school({
    slug: 'mohanlal-rampal-bhandari-kannada-school',
    name: 'Mohanlal Rampal Bhandari Kannada School',
    about: [
      'By 1990, families were asking for good schools that teach in their own language, and that demand kept growing. The Society responded by starting two new schools that year, one teaching in Kannada and one in Marathi. Mohanlal Rampal Bhandari Kannada School was the Kannada-medium school of the two. ',
      'The school began as a self-financed school, built and run with generous donations from people who believed that a child\'s mother tongue is the best foundation for learning. From the start it offered a full education from Kindergarten to Std. X. A child could join in the earliest years and stay right through to the end of secondary school in one familiar, supportive place.',
      'Over the years the school has grown steadily. Today it and its sister Marathi-medium school together teach more than 1,000 students. That growth reflects the trust parents place in a school that pairs good teaching with a strong connection to language and culture.',
      'In 2013 the Government recognised the schools\' contribution and granted them aid. Today 10 teachers across the two schools are paid by the Government. This support has helped the school stand on firmer ground while it keeps the community spirit it was founded on.',
      'The school still holds to its founding belief: children learn best, and grow most confidently, in a language they think and dream in.'
    ],
    headmaster: {
      name: 'Headmaster Name',
      quote: 'A short statement from the Headmaster of the Kannada School.',
      message: 'A message to students and parents of the Kannada School.',
    },
    facilities: 'Kannada School: library, laboratory and playground.',
    activities: 'Kannada School: clubs, sports and events.',
    contact: {
      address: 'Address, Belagavi, Karnataka',
      phone: '+91 00000 00000',
      email: 'kannada@domain.org',
    },
  }),

  school({
    slug: 'swatantra-senani-baburao-thakur-memorial-institute',
    name: 'Swatantra Senani Baburao Thakur Memorial Institute',
    about: [
      'Swatantra Senani Baburao Thakur Memorial Institute',
    ],
    headmaster: {
      name: 'Headmaster Name',
      quote: 'A short statement from the Headmaster of the Institute.',
      message: 'A message to students and parents of the Institute.',
    },
    facilities: 'Institute: library, laboratory and playground.',
    activities: 'Institute: clubs, sports and events.',
    contact: {
      address: 'Address, Belagavi, Karnataka',
      phone: '+91 00000 00000',
      email: 'institute@domain.org',
    },
  }),
]

export const getSchool = (slug) => schools.find((s) => s.slug === slug)

export const schoolSlug = (name) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')