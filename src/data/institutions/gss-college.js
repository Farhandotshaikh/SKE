// src/data/institutions/gss-college.js
import { img } from '../site'

export default {
  slug: "gss-college",
  name: "GSS College",
  logo: "/images/gss-logo.webp",
  contact: { phone: "+91 00000 00000", email: "info@yourdomain.org" },

  // Enabled pages (Main is always available)
  pages: [
    "about", "academics", "student-corner", "facilities",
    "placements", "admissions", "iqac", "student-information", "organisational-structure",
    "department", "academic-resources", "student-guidance"
  ],

  main: {
    hero: {
      image: "",                       // empty falls back to the default arcade image
      line1: "Govindram Seksaria",
      line2: "Science College (Autonomous)",
      text: "Build a strong foundation in science, supported by practical learning and a dedicated faculty.",
    },
    intro: [
      "First paragraph about the college.",
      "Second paragraph about the college.",
    ],
    introImage: "",
    quickLinks: [
      { icon: "book", title: "Academics", text: "Programmes and course combinations.", page: "academics" },
      { icon: "download", title: "Student Information", text: "Circulars, forms and results.", page: "student-information" },
      { icon: "briefcase", title: "Placements", text: "Recruiters and career support.", page: "placements" },
      { icon: "award", title: "Admissions", text: "Eligibility, process and fees.", page: "admissions" },
    ],
    message: {
      quote: "Placeholder: a short statement from the Principal.",
      text: "Placeholder: the Principal's message.",
      name: "Principal Name",
      role: "Principal, GSS College",
      photo: "",
    },
    programmes: [
      { icon: "flask", title: "Bachelor of Science (B.Sc.)", text: "Science degree with laboratory-based learning.", page: "academics" },
      { icon: "award", title: "Certificate Courses", text: "Short courses alongside degree studies.", page: "academics" },
      { icon: "compass", title: "Departments", text: "Explore faculty, facilities and activities.", page: "department" },
    ],
    events: [
      { day: "12", month: "Oct", title: "Event title goes here", venue: "Auditorium" },
      { day: "18", month: "Oct", title: "Event title goes here", venue: "Seminar Hall" },
      { day: "25", month: "Oct", title: "Event title goes here", venue: "Campus" },
      { day: "02", month: "Nov", title: "Event title goes here", venue: "Campus" },
    ],
    facilities: [
      { icon: "book", title: "Library", image: img.library },
      { icon: "flask", title: "Science Laboratories", image: img.lab },
      { icon: "mic", title: "Auditorium", image: img.auditorium },
    ],
  },

  about: {
    hero: {
      image: "",                       // empty falls back to the default arcade image
      line1: "About",
      line2: "GSS College",
      text: "Govindram Seksaria Science College, part of the South Konkan Education Society.",
    },
    intro: [
      "Govindram Seksaria Science (familiar as GSS) College is known for quality education and the all-round development of students. The College regards itself as an academic community where scholars, both students and teachers, have the freedom and responsibility to communicate, imbibe and enlarge mankind’s store of knowledge. It stands for academic excellence and endeavors to create an environment, which generates love for learning, habits of critical thought and effective communication.",
      "The college thereby aims to equip its students with an intellectual, social and ethical outlook that will make them productive members of society. Our effort in this direction has been appreciated by the National Assessment and Accreditation Council (NAAC), which awarded ‘GRADE A’ to our institution March 2016 after re-accreditation in the 3rd Cycle.",
    ],
    introImage: img.hero,                    // empty falls back to the gazebo image
    milestones: [
      { year: "1966", title: "GSS Science College", text: "Bifurcated from RPD College." },
      { year: "1984", title: "Geology Gold Medals", text: "First of 18 university gold medals in Geology" },
      { year: "2016", title: "NAAC Grade A", text: "Re-accredited with Grade A in the 3rd cycle." },
      { year: "2020–22", title: "Postgraduate Expansion", text: "M.Sc. programmes launched in Zoology, Microbiology and other departments" },
      { year: "2024–25", title: "Autonomous Status", text: "Began operating with an autonomous curriculum." },
      // ...more
    ],
    vision: "To be a centre for excellence in science education to build strong future generations for a vibrant and self–reliant nation",
    mission: "To commit ourselves to achieve our vision through relentless pursuit of knowledge, ensuring creativity and critical thinking, fostering human values and patriotic fervour",
    message: {
      quote: "Our campus is a temple of learning",
      text: "GSS College has continued to evolve with every passing year. The ever motivating environment at GSS for acquiring knowledge, promoting creativity and the strive for excellence gives the Seksarians ample scope to hone their skills and polish their talents to meet any future challenges.",
      name: "Prof. Abhay K. Samant",
      role: "Principal, GSS College",
      photo: "",
    },
  },
  structure: {
    hero: {
      image: img.hero,                       // empty falls back to the default arcade image
      line1: "Organisational",
      line2: "Structure",
      text: "How the college is led, managed and governed.",
    },
    message: {
      quote: "Our campus is a temple of learning",
      text: "GSS College has continued to evolve with every passing year. The ever motivating environment at GSS for acquiring knowledge, promoting creativity and the strive for excellence gives the Seksarians ample scope to hone their skills and polish their talents to meet any future challenges.",
      name: "Prof. Abhay K. Samant",
      role: "Principal, GSS College",
      photo: "",
    },
    management: [
      {
        name: "Shri S. Y. Prabhu",
        role: "Chairperson",
        photo: "/images/governing-council/S. Y. Prabhiu.webp"
      },
      {
        name: "Mrs M. M. Shanbhag",
        role: "Secretary",
        photo: "/images/governing-council/Madhuri Shanbag.webp"
      },
      {
        name: "Shri A. V. Shanbhag",
        role: "Member",
        photo: "/images/governing-council/Ashok Shanbag.webp"
      },
      {
        name: "Shri Sameer Tendolkar",
        role: "Member",
        photo: ""
      },
      {
        name: "Shri Sandeep Tendolkar",
        role: "Member",
        photo: "/images/governing-council/Sandeep Tendolkar.webp"
      },
    ],

    academicLeadership: [
      {
        name: "Prof B. M. Topinkatti",
        role: "Vice Principal",
        photo: ""
      },
      {
        name: "Prof M. S. Nagasurosh",
        role: "Dean, Academics",
        photo: ""
      },
      {
        name: "Shri Yogesh Joshi",
        role: "HOD",
        photo: ""
      },
      {
        name: "Dr J. Manjunna",
        role: "HOD",
        photo: ""
      },
    ],
    policies: [
      { title: "Code of conduct", type: "PDF", file: "s" },   // empty file hides the Download link
      { title: "Procedures", type: "PDF", file: "s" },
      { title: "Policies & ethics", type: "PDF", file: "s" },
      { title: "Anti-ragging policy", type: "PDF", file: "s" },
      // ...more
    ],
  },
  // Add inside each college's data file, next to main, about and structure
  departments: [
    {
      slug: "department-1",                    // used by the filter chip and the URL hash
      name: "Physics Department",                    // chip label (the overview heading uses the same name)
      overview: "One of GSS's largest departments, offering B.Sc. Physics across four laboratories, including a dark room for optical experiments. Teaching blends problem solving, research projects and seminars.",
      image: "",                               // empty falls back to a default image
      facilities: [
        { icon: "flask", title: "Laboratory", image: img.lab },
        { icon: "book", title: "Library corner", image: img.library },
        { icon: "presentation", title: "Seminar room", image: img.seminar },
      ],
      faculty: [
        { name: "Mr. Bharat M. Topinkatti", role: "Associate Professor & Head", detail: "M.Sc.", photo: "" },
        { name: "Dr. Lata S. Laxmeshwar", role: "Associate Professor", detail: "M.Sc., B.Ed., M.Phil., Ph.D.", photo: "" },
        { name: "Mr. Pandurang S. Patil", role: "Associate Professor", detail: "M.Sc., M.Phil., B.Ed.", photo: "" },
      ],
      activities: [
        { icon: "users", title: "Certificate course", text: "Electrical wiring and maintenance for UG students." },
        { icon: "award", title: "Study tours", text: "Regular department study tours." },
        { icon: "trophy", title: "New courses", text: "Medical Physics and Optical Fibre, from 2025-26." },
      ],
    },
    {
      slug: "department-2",
      name: "Chemistry Department",
      overview: "Rooted in 1945 and one of the college's largest departments. Students train in six modern labs, with seminars, workshops and industry visits linking classroom concepts to real applications.",
      image: "",
      facilities: [
        { icon: "flask", title: "Laboratory", image: img.lab },
        { icon: "book", title: "Library corner", image: img.library },
        { icon: "presentation", title: "Seminar room", image: img.seminar },
      ],
      faculty: [
        {
          name: "Mr. Ramesh T. Katamble",
          role: "Assistant Professor & Head",
          detail: "M.Sc., B.Ed., M.Phil.",
          photo: ""
        },
        {
          name: "Mr. Abhay K. Samant",
          role: "Associate Professor & Principal",
          detail: "M.Sc.",
          photo: ""
        },
        {
          name: "Dr. Sandeep M. Deshpande",
          role: "Associate Professor",
          detail: "M.Sc., Ph.D.",
          photo: ""
        },
        {
          name: "Dr. Vinay A. Sunagar",
          role: "Associate Professor",
          detail: "M.Sc., Ph.D.",
          photo: ""
        }
      ],
      activities: [
        {
          icon: "flask-conical",
          title: "Funded Research",
          text: "One DST major and four UGC minor research projects supporting academic research and innovation."
        },
        {
          icon: "factory",
          title: "Industry Visits",
          text: "Visits to sugar factories connect classroom theory with practical industrial experience."
        },
        {
          icon: "lightbulb",
          title: "Hands-on Workshops",
          text: "Practical workshops on detergent and candle making develop entrepreneurial and technical skills."
        },
      ],
    },
    {
      slug: "department-3",
      name: "Mathematics Department",
      overview: "Builds analytical thinking through algebra, calculus and numerical analysis. The Mathematics Laboratory supports mathematical modelling and computation using Scilab and Maxima.",
      image: "",
      facilities: [
        { icon: "flask", title: "Laboratory", image: img.lab },
        { icon: "book", title: "Library corner", image: img.library },
        { icon: "presentation", title: "Seminar room", image: img.seminar },
      ],
      faculty: [
        {
          name: "Prof. M. S. Nagasuresh",
          role: "Associate Professor & Head",
          detail: "M.Sc., SLET",
          photo: ""
        },
        {
          name: "Dr. Mandakini N. Muchandi",
          role: "Assistant Professor",
          detail: "M.Sc., M.Phil., Ph.D.",
          photo: ""
        },
        {
          name: "Shreenivas R. Kirsur",
          role: "Assistant Professor",
          detail: "M.Sc., Ph.D.",
          photo: ""
        },
        {
          name: "Mrs. Madhumati Y. Wali",
          role: "Assistant Professor",
          detail: "M.Sc., B.Ed.",
          photo: ""
        },
      ],
      activities: [
        {
          icon: "presentation",
          title: "Academic Symposia",
          text: "Symposia covering graphs, geometry and operator theory to encourage mathematical exploration."
        },
        {
          icon: "book-open",
          title: "Special Lectures",
          text: "Expert lectures on careers in Mathematics and internship opportunities with NGOs."
        },
        {
          icon: "graduation-cap",
          title: "Student Projects",
          text: "Annual B.Sc. student project work for the academic year 2024–25, promoting independent learning and research."
        },
      ],
    },
    {
      slug: "department-4",
      name: "Botany Department",
      overview: "Offering degree-level Botany education since 1971, the department promotes practical and experiential learning through its botanical garden, museum, glass house and instrumentation room. Students gain hands-on experience through field visits, research projects and campus conservation initiatives.",
      image: "",
      facilities: [
        { icon: "flask", title: "Laboratory", image: img.lab },
        { icon: "book", title: "Library corner", image: img.library },
        { icon: "presentation", title: "Seminar room", image: img.seminar },
      ],
      faculty: [
        {
          name: "Dr. Y. B. Dalvi",
          role: "Associate Professor",
          detail: "M.Sc., Ph.D., SET",
          photo: ""
        },
        {
          name: "Smt. B. R. Sholapurmath",
          role: "Assistant Professor",
          detail: "M.Sc., M.Phil.",
          photo: ""
        },
        {
          name: "Dr. Dhanashree Subhash Patil",
          role: "Lecturer",
          detail: "M.Sc., Ph.D.",
          photo: ""
        },
      ],
      activities: [
        {
          icon: "qr-code",
          title: "Campus Tree QR Codes",
          text: "QR-coded trees across the campus promote interactive learning and easy access to botanical information."
        },
        {
          icon: "handshake",
          title: "Research MoU",
          text: "Research collaboration with the Mhadei Research Centre, Chorla, encourages academic and scientific exchange."
        },
        {
          icon: "leaf",
          title: "Nature & Environment Events",
          text: "Celebrations of Wildlife Week, Van Mahotsav and World Water Day promote environmental awareness and conservation."
        },
      ],
    },
    {
      slug: "department-5",
      name: "Zoology Department",
      overview: "The department houses one of North Karnataka's largest animal museums, featuring specimens collected by students and faculty. Through well-equipped laboratories, field visits and certificate courses, it provides practical learning experiences and prepares students for careers in biological sciences.",
      image: "",
      facilities: [
        { icon: "flask", title: "Laboratory", image: img.lab },
        { icon: "book", title: "Library corner", image: img.library },
        { icon: "presentation", title: "Seminar room", image: img.seminar },
      ],
      faculty: [
        {
          name: "Dr. Goundadkar Basavaraj",
          role: "Head of Department",
          detail: "M.Sc., Ph.D.",
          photo: ""
        },
        {
          name: "Dr. Amrapali P. Rajput",
          role: "Lecturer",
          detail: "M.Sc., Ph.D.",
          photo: ""
        },
        {
          name: "Mrs. Mansi M. Sawant",
          role: "Lecturer",
          detail: "M.Sc.",
          photo: ""
        },
      ],
      activities: [
        {
          icon: "paw-print",
          title: "Wildlife Week",
          text: "Wildlife awareness programmes organised in collaboration with KRCZM, along with celebrations of International Tiger Day."
        },
        {
          icon: "leaf",
          title: "Clean Sacred Grove",
          text: "Environmental outreach and cleanliness drives at the sacred groves of Chapoli and Kanbargi."
        },
        {
          icon: "graduation-cap",
          title: "Certificate Course",
          text: "A certificate course in Food and Nutrition providing additional practical knowledge and skill development."
        },
      ],
    },
    {
      slug: "department-6",
      name: "Computer Science Department",
      overview: "Established in 1995, the department combines strong theoretical foundations with practical training in programming, databases and computer networks. Regular workshops on Artificial Intelligence, cloud computing and the Internet of Things help students stay updated with emerging technologies and industry trends.",
      image: "",
      facilities: [
        { icon: "flask", title: "Laboratory", image: img.lab },
        { icon: "book", title: "Library corner", image: img.library },
        { icon: "presentation", title: "Seminar room", image: img.seminar },
      ],
      faculty: [
        {
          name: "Mrs. Sharvari Subash Desai",
          role: "Head of Department",
          detail: "M.C.M",
          photo: ""
        },
        {
          name: "Mr. Venkatesh R. Kalasapur",
          role: "Lecturer",
          detail: "MCA",
          photo: ""
        },
        {
          name: "Mrs. Bhagyashree U. Deshpande",
          role: "Lecturer",
          detail: "M.C.A.",
          photo: ""
        },
        {
          name: "Mrs. Devyani V. Kittur",
          role: "Lecturer",
          detail: "M.C.A.",
          photo: ""
        },
      ],
      activities: [
        {
          icon: "laptop",
          title: "Technology Workshops",
          text: "Practical workshops covering AWS, IoT, Python programming, shell scripting and Artificial Intelligence fundamentals."
        },
        {
          icon: "briefcase",
          title: "Career Guidance",
          text: "Career guidance sessions introduce students to opportunities, emerging roles and career pathways in the IT industry."
        },
        {
          icon: "users",
          title: "Extension Activities",
          text: "Community outreach and extension programmes conducted during the academic year 2023–24."
        },
      ],
    },
    {
      slug: "department-7",
      name: "Geology Department",
      overview: "Established in 1966, the department offers comprehensive learning in field geology, coastal sedimentology and remote sensing. Students gain practical experience through educational study tours, a geological museum housing over 2,000 specimens and modern geological survey instruments.",
      image: "",
      facilities: [
        { icon: "flask", title: "Laboratory", image: img.lab },
        { icon: "book", title: "Library corner", image: img.library },
        { icon: "presentation", title: "Seminar room", image: img.seminar },
      ],
      faculty: [
        {
          name: "Mr. Suraj Subhash Mense",
          role: "Head & Lecturer",
          detail: "M.Sc. (Applied Geology)",
          photo: ""
        },
        {
          name: "Dr. Raju Sukhaye",
          role: "Lecturer",
          detail: "M.Sc., Ph.D.",
          photo: ""
        },
        {
          name: "Mrs. Priyanka S. Shinde",
          role: "Lecturer",
          detail: "M.Sc. (Applied Geology)",
          photo: ""
        },
      ],
      activities: [
        {
          icon: "microscope",
          title: "Funded Research",
          text: "Four major and one minor research projects supported by UGC, DST and MoES, contributing to geological research and development."
        },
        {
          icon: "medal",
          title: "University Gold Medals",
          text: "Department students have secured 18 university gold medals since 1984, reflecting a strong record of academic excellence."
        },
        {
          icon: "mountain",
          title: "Field Study Tours",
          text: "Educational geological field visits to Rajasthan, Holenarsipura, Gokak and other locations provide valuable fieldwork experience."
        },
      ],
    },
    {
      slug: "department-8",
      name: "Language Department",
      overview: "The department offers instruction in five languages: English, Kannada, Marathi, Hindi and Sanskrit, making it one of the few colleges to provide such a diverse language curriculum. It focuses on developing communication skills, literary appreciation and cultural awareness while enriching campus life through debates, elocution competitions and the college magazine.",
      image: "",
      facilities: [
        { icon: "flask", title: "Laboratory", image: img.lab },
        { icon: "book", title: "Library corner", image: img.library },
        { icon: "presentation", title: "Seminar room", image: img.seminar },
      ],
      faculty: [
        {
          name: "Sonali B. Kangale",
          role: "Head & Lecturer in Marathi",
          detail: "M.A., B.Ed., KSET",
          photo: ""
        },
        {
          name: "Mrs. Celina Paul",
          role: "Lecturer in English",
          detail: "M.A., B.Ed.",
          photo: ""
        },
        {
          name: "Mr. Avadhoot Joshi",
          role: "Lecturer in Sanskrit",
          detail: "M.A.",
          photo: ""
        },
        {
          name: "Smt. Annapoorna S. Kalaburagi",
          role: "Lecturer in Kannada",
          detail: "M.A., B.Ed.",
          photo: ""
        },
        {
          name: "Miss Ravina M. Fernandes",
          role: "Lecturer in Hindi",
          detail: "M.A., B.Ed.",
          photo: ""
        },
      ],
      activities: [
        {
          icon: "languages",
          title: "Five Languages",
          text: "Teaching and promoting English, Kannada, Marathi, Hindi and Sanskrit to encourage multilingual communication and literary understanding."
        },
        {
          icon: "presentation",
          title: "Seminars & Guest Lectures",
          text: "Student seminars and special guest lectures in Marathi provide opportunities for literary discussion and academic enrichment."
        },
        {
          icon: "landmark",
          title: "Shared Heritage",
          text: "The department shares a historic association with RPD College, dating back to the period before 1966."
        },
      ],
    },
    {
      slug: "department-9",
      name: "M.Sc. Chemistry Department",
      overview: "The department offers the only M.Sc. Organic Chemistry programme under Rani Channamma University. Housed in a 7,000 sq. ft. facility, it features dedicated research laboratories and advanced scientific instruments. The programme also introduces specialised training in cosmetic chemistry to expand students' career opportunities.",
      image: "",
      facilities: [
        { icon: "flask", title: "Laboratory", image: img.lab },
        { icon: "book", title: "Library corner", image: img.library },
        { icon: "presentation", title: "Seminar room", image: img.seminar },
      ],
      faculty: [
        {
          name: "Mrs. Charushila V. Balikai",
          role: "Coordinator",
          detail: "M.Sc., B.Ed., KSET",
          photo: ""
        },
        {
          name: "Dr. Dinesh M. Patil",
          role: "Lecturer",
          detail: "M.Sc., Ph.D.",
          photo: ""
        },
        {
          name: "Dr. Priya R. Kadam",
          role: "Lecturer",
          detail: "M.Sc., Ph.D.",
          photo: ""
        },
        {
          name: "Mrs. Vinaya P. Pitre",
          role: "Lecturer",
          detail: "M.Sc., B.Ed.",
          photo: ""
        },
      ],
      activities: [
        {
          icon: "graduation-cap",
          title: "Cosmetic Chemistry Diploma",
          text: "An advanced diploma in Cosmetic Chemistry introduced from the academic year 2025–26 to develop specialised industry-oriented skills."
        },
        {
          icon: "flask-conical",
          title: "Drug Design Workshops",
          text: "Specialised workshops on Computer-Aided Drug Design (CADD) and molecular docking introduce students to modern drug discovery techniques."
        },
        {
          icon: "factory",
          title: "Industry Visits",
          text: "Educational visits to Anthem Biosciences and Gold Plus Glass provide practical exposure to industrial processes and applications of chemistry."
        },
      ],
    },
    {
      slug: "department-10",
      name: "M.Sc. Botany Department",
      overview: "Established in 2015, the department provides advanced botanical education supported by eight laboratories, a dedicated research laboratory, botanical garden and museum. Students actively document and study local biodiversity, from campus fungi to the fern diversity of Belagavi, combining academic learning with practical research.",
      image: "",
      facilities: [
        { icon: "flask", title: "Laboratory", image: img.lab },
        { icon: "book", title: "Library corner", image: img.library },
        { icon: "presentation", title: "Seminar room", image: img.seminar },
      ],
      faculty: [
        {
          name: "Dr. Santoshkumar Jayagoudar",
          role: "Coordinator",
          detail: "M.Sc. (Gold Medal), Ph.D., CSIR-NET",
          photo: ""
        },
        {
          name: "Dr. Rutuja Kolte",
          role: "Lecturer",
          detail: "M.Sc., Ph.D.",
          photo: ""
        },
        {
          name: "Miss Smeeta Vilas Chavan",
          role: "Lecturer",
          detail: "M.Sc., B.Ed.",
          photo: ""
        },
      ],
      activities: [
        {
          icon: "qr-code",
          title: "Campus Tree Repository",
          text: "QR-tagged campus trees documented on an open-source platform, making botanical information accessible for interactive learning."
        },
        {
          icon: "leaf",
          title: "Biodiversity Surveys",
          text: "Research surveys documenting approximately 90 fungal species and 52 fern species, highlighting the biodiversity of the region."
        },
        {
          icon: "handshake",
          title: "Research MoUs",
          text: "Academic and research collaborations with Mhadei Research Centre and Gogate Jogalekar College to encourage scientific study and knowledge exchange."
        },
      ],
    },
    {
      slug: "department-11",
      name: "M.Sc. Biochemistry",
      overview: "Established in 2022, the two-year M.Sc. Biochemistry programme explores the molecular and chemical foundations of life. With a strong emphasis on laboratory training, the department provides students with research exposure through visits to scientific institutes, academic seminars and national and international conferences.",
      image: "",
      facilities: [
        { icon: "flask", title: "Laboratory", image: img.lab },
        { icon: "book", title: "Library corner", image: img.library },
        { icon: "presentation", title: "Seminar room", image: img.seminar },
      ],
      faculty: [
        {
          name: "Dr. Varsha Jayakar",
          role: "Coordinator & Assistant Professor",
          detail: "M.Sc., Ph.D.",
          photo: ""
        },
        {
          name: "Dr. Vinayak Lokapur",
          role: "Assistant Professor",
          detail: "M.Sc., Ph.D.",
          photo: ""
        },
      ],
      activities: [
        {
          icon: "microscope",
          title: "Research Institute Visits",
          text: "Educational visits to ICMR-NITM, KLE BSRC and KUD laboratories provide exposure to advanced research and scientific practices."
        },
        {
          icon: "bus",
          title: "Educational Study Tour",
          text: "Study tour to CSIR-NIO and Goa University, offering insights into scientific research and higher education."
        },
        {
          icon: "globe",
          title: "National & International Conferences",
          text: "Students participate in national and international academic conferences to explore emerging research and interact with the scientific community."
        },
      ],
    },
    {
      slug: "department-12",
      name: "M.Sc. Zoology",
      overview: "Established in 2021, the department provides advanced zoological education supported by four laboratories and a museum housing approximately 700 specimens. Students undertake research projects involving earthworms, Drosophila and zooplankton while gaining practical exposure through specialised workshops and hands-on training.",
      image: "",
      facilities: [
        { icon: "flask", title: "Laboratory", image: img.lab },
        { icon: "book", title: "Library corner", image: img.library },
        { icon: "presentation", title: "Seminar room", image: img.seminar },
      ],
      faculty: [
        {
          name: "Dr. Prasad A. Deshpande",
          role: "Coordinator",
          detail: "M.Sc., Ph.D.",
          photo: ""
        },
        {
          name: "Shashikiran P. Kandhare",
          role: "Lecturer",
          detail: "M.Sc.",
          photo: ""
        },
        {
          name: "Puja P. Gojekar",
          role: "Lecturer",
          detail: "M.Sc.",
          photo: ""
        },
      ],
      activities: [
        {
          icon: "microscope",
          title: "Student Research Projects",
          text: "Six ongoing student research projects using animal models, including earthworms, Drosophila and zooplankton."
        },
        {
          icon: "graduation-cap",
          title: "Specialised Workshops",
          text: "Practical workshops on taxidermy and Drosophila identification enhance laboratory skills and scientific understanding."
        },
        {
          icon: "book-open",
          title: "Autonomous Curriculum",
          text: "An autonomous syllabus designed to strengthen subject knowledge and prepare students for competitive examinations."
        },
      ],
    },
    {
      slug: "department-13",
      name: "M.Sc. Environmental Science",
      overview: "Established in 2022, the programme offers an interdisciplinary approach to environmental studies, integrating biology, chemistry, geology and environmental policy. Emphasising experiential learning, students participate in field studies and conservation activities across the Tillari region and the Western Ghats.",
      image: "",
      facilities: [
        { icon: "flask", title: "Laboratory", image: img.lab },
        { icon: "book", title: "Library corner", image: img.library },
        { icon: "presentation", title: "Seminar room", image: img.seminar },
      ],
      faculty: [
        {
          name: "Mr. Rahul Prabhukhanolkar",
          role: "Course Coordinator",
          detail: "M.Sc. (Environmental Science), GIS & Ornithology Certified",
          photo: ""
        },
        {
          name: "Joyceton Horta",
          role: "Lecturer",
          detail: "M.Sc., B.Ed.",
          photo: ""
        },
      ],
      activities: [
        {
          icon: "medal",
          title: "University Gold Medal",
          text: "A student from the 2023–25 batch received a university gold medal, recognising outstanding academic achievement."
        },
        {
          icon: "mountain",
          title: "Field Expeditions",
          text: "Educational field expeditions to Tillari Conservation Reserve and sacred groves provide practical exposure to biodiversity and conservation."
        },
        {
          icon: "map",
          title: "Specialist Workshops",
          text: "Workshops on ornithology and GIS-based biodiversity mapping develop specialised skills in wildlife observation and environmental research."
        },
      ],
    },
  ],
  departmentsHero: { image: img.lab, line1: "Our", line2: "Departments", text: "Choose a department to see its faculty, facilities, activities and achievements." },
  studentCornerHero: { image: img.exhibition, line1: "Student", line2: "Corner", text: "Activities, news and events from across campus life at GSS College." },
  // Add inside each college's data file, next to main, about, structure and departments
  studentCorner: {
    explore: [
      { icon: "download", title: "Student Information", text: "RTI, forms, circulars, reports, prospectus and results.", page: "student-information" },
      { icon: "compass", title: "Student Guidance & Mentoring", text: "Mentoring, counselling and career guidance.", page: "student-guidance" },   // add a page key once that page exists
    ],

    events: [
      { day: "12", month: "Oct", title: "Event title goes here", venue: "Auditorium" },
      { day: "18", month: "Oct", title: "Event title goes here", venue: "Seminar Hall" },
      { day: "25", month: "Oct", title: "Event title goes here", venue: "Campus" },
      { day: "02", month: "Nov", title: "Event title goes here", venue: "Campus" },
    ],

    // Filter chips: "All" is added automatically, so list only the categories
    newsCategories: ["News", "Events", "Clubs", "Sports"],

    news: [
      { category: "Events", date: "Oct 08", title: "Srujan 2026: Where Student Talent Takes the Spotlight", image: img.seminar, link: "" },
      { category: "News", date: "Sep 21", title: "News headline goes here", image: img.exhibition, link: "" },
      { category: "Clubs", date: "Sep 14", title: "News headline goes here", image: img.planting, link: "" },
      // ...more; each item's category must match one in newsCategories
    ],
  },
  // Add inside each college's data file, next to main, about, structure, departments and studentCorner
  placements: {
    about: {
      text: "The Placement Cell connects GSS students with employers and prepares them for the move from campus to career. It supports students from their first application to their final interview, through recruitment drives, training and industry interaction.",
      image: img.exhibition,                              // empty falls back to a default image
    },

    // Stats strip: values are strings so you can write "00%", "00+", "000+"
    stats: [
      { value: "100%", label: "Placement Rate" },
      { value: "50+", label: "Recruiters" },
      { value: "1000+", label: "Offers" },
    ],

    // Companies That Visit: add a logo path to show the logo; the name shows when logo is empty
    companies: [
      { name: "Company Logo", logo: "" },
      { name: "Company Logo", logo: "" },
      { name: "Company Logo", logo: "" },
      { name: "Company Logo", logo: "" },
      { name: "Company Logo", logo: "" },
    ],

    // Campus Recruitment: the 01, 02, 03... numbers are generated from the order
    process: [
      { title: "Register", text: "Sign up with the placement cell." },
      { title: "Prepare", text: "Soft skills and aptitude training." },
      { title: "Interview", text: "Attend campus recruitment drives." },
      { title: "Offer", text: "Receive and accept offers." },
    ],

    // Career Preparation
    preparation: [
      { icon: "briefcase", title: "Internship Opportunities", text: "Internships with industry and research partners." },
      { icon: "users", title: "Soft Skills", text: "Communication and personality development training." },
      { icon: "target", title: "Aptitude", text: "Training and practice tests for placement drives." },
    ],
  },
  placementsHero: { image: img.exhibition, line1: "Placements", line2: "& Careers", text: "Preparing students for campus recruitment, internships and their first roles." },
  // Add inside each college's data file, next to main, about, structure, departments, studentCorner and placements
  admissions: {
    // "Why GSS College?": the heading uses the college name automatically
    why: [
      { icon: "landmark", title: "A Heritage Campus", text: "Six decades of science education since 1966." },
      { icon: "flask", title: "Practical Learning", text: "Well-equipped labs, museums and field visits." },
      { icon: "users", title: "Dedicated Faculty", text: "Qualified faculty who guide every student." },
    ],

    // Eligibility table
    eligibilityNote: "Minimum qualifications for each programme at GSS.",
    eligibility: [
      {
        programme: "B.Sc.",
        qualification: "Pre-university (Science)",
        criteria: "Merit in qualifying examination",
        intake: "00"
      },
      {
        programme: "BCA",
        qualification: "10+2 Science or Commerce with Mathematics, Business Mathematics, Accountancy or Computer Science; OR a 3-year Diploma in Computer or Information Science.",
        criteria: "Merit in qualifying examination",
        intake: "00"
      },
      {
        programme: "M.Sc.",
        qualification: "Relevant bachelor's degree",
        criteria: "Merit in qualifying examination",
        intake: "00"
      },
    ],

    // Admission Process: the 01, 02, 03... numbers are generated from the order
    process: [
      { title: "Apply", text: "Fill in the application form." },
      { title: "Submit documents", text: " Bring originals and copies for review." },
      { title: "Verification", text: "The college checks your application." },
      { title: "Pay fees", text: "Pay the fees to confirm your seat." },
    ],

    // Documents Required
    documents: [
      {
        title: "Marks Cards",
        text: "Submit original marks cards along with attested photocopies of qualifying examinations."
      },
      {
        title: "Transfer Certificate",
        text: "Transfer certificate issued by your previous educational institution."
      },
      {
        title: "Identity Proof",
        text: "Aadhaar card or another valid government-issued identity document."
      },
      {
        title: "Photographs",
        text: "Recent passport-size photographs as specified by the college."
      },
      {
        title: "Caste Certificate",
        text: "Valid caste certificate required for students applying under reserved categories."
      },
      {
        title: "Migration Certificate",
        text: "Migration certificate for students coming from other boards or universities, wherever applicable."
      },
    ],

    // Fees Information
    feesNote: "Amounts below are placeholders.",
    feeFile: "",                                  // PDF path; an empty value hides "Download fee structure"
    fees: [
      {
        programme: "B.Sc.",
        tuition: "To be announced",
        other: "To be announced",
        total: "To be announced"
      },
      {
        programme: "BCA",
        tuition: "To be announced",
        other: "To be announced",
        total: "To be announced"
      },
      {
        programme: "M.Sc.",
        tuition: "To be announced",
        other: "To be announced",
        total: "To be announced"
      },
    ],
  },
  admissionsHero: { image: "", line1: "Admissions", line2: "2026-27", text: "Everything you need to apply to GSS College." },
  iqacHero: { image: img.hero, line1: "Internal Quality", line2: "Assurance Cell", text: "How the college plans, monitors and improves quality." },
  // Add inside each college's data file, next to main, about, structure, departments, studentCorner, placements and admissions
  iqac: {
    about: {
      text: "Placeholder: the purpose of the IQAC and its role at the college.",
    },

    // IQAC Composition: same card layout as the other people sections
    composition: [
      { name: "Member Name", role: "Role", photo: "" },
      { name: "Member Name", role: "Role", photo: "" },
      { name: "Member Name", role: "Role", photo: "" },
      { name: "Member Name", role: "Role", photo: "" },
    ],

    // Reports & Documents: an empty file hides that row's Download link
    reports: [
      { title: "AQAR report", type: "PDF", file: "s" },
      { title: "NAAC self-study report", type: "PDF", file: "s" },
      { title: "Meeting minutes", type: "PDF", file: "s" },
      { title: "Quality initiatives", type: "PDF", file: "s" },
      // ...more
    ],
  },
  // Add inside each college's data file, next to main, about, structure, departments, studentCorner, placements, admissions and iqac
  facilities: {
    // Filter chips: "All" is added automatically, so list only the categories
    categories: ["Academic", "Laboratories", "Sports", "Student Spaces"],

    // Each tile's category must match one in categories; it is also the small amber label on the tile
    items: [
      { icon: "book", title: "Library", category: "Academic", image: img.library },
      { icon: "flask", title: "Science Laboratories", category: "Laboratories", image: img.lab },
      { icon: "mic", title: "Auditorium", category: "Student Spaces", image: img.auditorium },
      { icon: "trophy", title: "Football Ground Cricket Pitch", category: "Sports", image: img.sports },
      { icon: "presentation", title: "Seminar Halls", category: "Academic", image: img.seminar },
      { icon: "trophy", title: "Basketball Court", category: "Sports", image: img.sports },
      { icon: "compass", title: "Gardens", category: "Student Spaces", image: img.gazebo },
      // ...more
    ],
  },
  facilitiesHero: { image: img.auditorium, line1: "Infrastructure", line2: "& Facilities", text: "Select a facility to read more about it." },
  studentInformationHero: { image: img.libraryBuilding, line1: "Student", line2: "Information", text: "Official documents and notices, all in one place." },
  studentInformation: {
    categories: ["RTI Information", "Forms", "Circulars", "Reports", "Prospectus"],

    documents: [
      { title: "RTI information", type: "PDF", category: "RTI Information", file: "s" },
      { title: "Application form", type: "PDF", category: "Forms", file: "s" },
      { title: "Circular title", type: "PDF", category: "Circulars", file: "s" },
      { title: "Annual report", type: "PDF", category: "Reports", file: "s" },
      { title: "College prospectus", type: "PDF", category: "Prospectus", file: "s" },
      { title: "Circular title", type: "PDF", category: "Circulars", file: "s" },
    ],

    results: {
      text: "Results open on the university results portal.",
      link: "",
      buttonLabel: "View Results",
    },
  },
  academicResourcesHero: { image: img.libraryBuilding, line1: "Academic", line2: "Resources", text: "Syllabus, time tables, the academic calendar and model question papers in one place." },
  // Add inside each college's data file, next to main, about, structure, departments, studentCorner, placements, admissions, iqac, facilities, studentInformation and guidance
  academicResources: {
    // Syllabus: chips filter by semester, and "All" is added automatically
    syllabusNote: "Select your programme and semester to download.",
    semesters: ["Semester 1", "Semester 2", "Semester 3", "Semester 4", "Semester 5", "Semester 6"],
    syllabus: [
      { title: "Syllabus — Subject name", type: "PDF", semester: "Semester 1", file: "" },
      { title: "Syllabus — Subject name", type: "PDF", semester: "Semester 2", file: "" },
      { title: "Syllabus — Subject name", type: "PDF", semester: "Semester 3", file: "" },
      // ...more; each semester must match one in semesters
    ],

    // Time Tables: column headings and rows are both data, so a college can have more slots
    timetable: {
      columns: ["Slot 1", "Slot 2", "Slot 3"],
      rows: [
        { day: "Monday", slots: ["Subject", "Subject", "Subject"] },
        { day: "Tuesday", slots: ["Subject", "Subject", "Subject"] },
        { day: "Wednesday", slots: ["Subject", "Subject", "Subject"] },
        { day: "Thursday", slots: ["Subject", "Subject", "Subject"] },
        { day: "Friday", slots: ["Subject", "Subject", "Subject"] },
      ],
    },

    // Academic Calendar: the small grey label on each card is the category
    calendarFile: "",                              // PDF path; an empty value hides "Download calendar"
    calendar: [
      { day: "01", month: "Jun", title: "Term begins", category: "Academic" },
      { day: "15", month: "Sep", title: "Internal assessments", category: "Exams" },
      { day: "20", month: "Oct", title: "Semester break", category: "Holiday" },
      { day: "05", month: "Nov", title: "Semester examinations", category: "Exams" },
    ],

    // Model Question Papers
    questionPapers: [
      { title: "MQP — Subject name", type: "PDF", file: "" },
      { title: "MQP — Subject name", type: "PDF", file: "" },
      { title: "MQP — Subject name", type: "PDF", file: "" },
    ],
  },
  academicsHero: { image: img.lab, line1: "Academics", line2: "at GSS", text: "Programmes offered, course combinations and certificate courses." },
  academics: {
    programmes: [
      {
        icon: "flask",
        category: "Degree",
        title: "Bachelor of Science (B.Sc.)",
        text: "Science degree with laboratory-based learning.",
        image: img.lab,
        description: "Science degree with laboratory-based learning. Placeholder: a fuller description of the programme, its structure and outcomes.",
        details: [
          { label: "Duration", value: "To be confirmed" },
          { label: "Eligibility", value: "Pre-university (Science)" },
          { label: "Affiliation", value: "Rani Channamma University, Belagavi" },
          { label: "Medium of instruction", value: "To be confirmed" },
        ],
        syllabusFile: "s",
      },
      {
        icon: "compass",
        category: "Degree",
        title: "Programme name",
        text: "Placeholder: programme to be confirmed.",
        image: img.seminar,
        description: "Placeholder: a fuller description of the programme, its structure and outcomes.",
        details: [
          { label: "Duration", value: "To be confirmed" },
          { label: "Eligibility", value: "To be confirmed" },
          { label: "Affiliation", value: "Rani Channamma University, Belagavi" },
          { label: "Medium of instruction", value: "To be confirmed" },
        ],
        syllabusFile: "s",
      },
      {
        icon: "award",
        category: "Certificate",
        title: "Certificate Courses",
        text: "Short courses alongside degree studies.",
        image: img.exhibition,
        description: "Short courses alongside degree studies. Placeholder: a fuller description of the courses.",
        details: [
          { label: "Duration", value: "To be confirmed" },
          { label: "Eligibility", value: "To be confirmed" },
          { label: "Affiliation", value: "To be confirmed" },
          { label: "Medium of instruction", value: "To be confirmed" },
        ],
        syllabusFile: "s",
      },
    ],

    combinationsNote: "Subject combinations below are samples, to be replaced by the college.",
    combinations: [
      {
        name: "Combination 1",
        programme: "Degree",
        subjects: ["Subject", "Subject", "Subject"],
        duration: "0 years",
        description: "Placeholder: what this combination focuses on and who it suits.",
        details: [
          { label: "Duration", value: "To be confirmed" },
          { label: "Eligibility", value: "Pre-university (Science)" },
          { label: "Further study & careers", value: "To be confirmed" },
        ],
        syllabusFile: "s",
      },
      {
        name: "Combination 2",
        programme: "Degree",
        subjects: ["Subject", "Subject", "Subject"],
        duration: "0 years",
        description: "Placeholder: what this combination focuses on and who it suits.",
        details: [
          { label: "Duration", value: "To be confirmed" },
          { label: "Eligibility", value: "Pre-university (Science)" },
          { label: "Further study & careers", value: "To be confirmed" },
        ],
        syllabusFile: "s",
      },
      {
        name: "Combination 3",
        programme: "Degree",
        subjects: ["Subject", "Subject", "Subject"],
        duration: "0 years",
        description: "Placeholder: what this combination focuses on and who it suits.",
        details: [
          { label: "Duration", value: "To be confirmed" },
          { label: "Eligibility", value: "Pre-university (Science)" },
          { label: "Further study & careers", value: "To be confirmed" },
        ],
        syllabusFile: "s",
      },
      {
        name: "Combination 4",
        programme: "Degree",
        subjects: ["Subject", "Subject", "Subject"],
        duration: "0 years",
        description: "Placeholder: what this combination focuses on and who it suits.",
        details: [
          { label: "Duration", value: "To be confirmed" },
          { label: "Eligibility", value: "Pre-university (Science)" },
          { label: "Further study & careers", value: "To be confirmed" },
        ],
        syllabusFile: "s",
      },
    ],

    certificates: [
      { icon: "award", title: "Course name", text: "Placeholder: duration and eligibility." },
      { icon: "award", title: "Course name", text: "Placeholder: duration and eligibility." },
      { icon: "award", title: "Course name", text: "Placeholder: duration and eligibility." },
    ],

    explore: [
      { icon: "users", title: "Departments", text: "Faculty, facilities, activities and achievements.", page: "department" },
      { icon: "book", title: "Academic Resources", text: "Syllabus, time tables, calendar and MQPs.", page: "academic-resources" },
    ],
  },
  guidanceHero: { image: img.seminar, line1: "Guidance", line2: "& Mentoring", text: "Support for every stage of college life, from academics to careers." },
  // Add inside each college's data file, next to main, about, structure, departments, studentCorner, placements, admissions, iqac, facilities and studentInformation
  guidance: {
    // How We Support You: 5 cards, 3 across (the last row has 2, as in the design)
    support: [
      { icon: "book", title: "Academic Mentoring", text: "Personal guidance from faculty at every stage." },
      { icon: "users", title: "Counselling", text: "Support for academic and personal concerns." },
      { icon: "briefcase", title: "Career Guidance", text: "Sessions with counsellors to plan your next step." },
      { icon: "target", title: "Entrance Examination Guidance", text: "Preparation support for NEET, JEE, NDA and other exams." },
      { icon: "award", title: "Student Welfare", text: "Scholarships, safety committees and wellness facilities." },
    ],

    // Getting Support: the 01, 02, 03 numbers are generated from the order
    process: [
      { title: "Reach out", text: "Tell your mentor or the guidance cell what you need." },
      { title: "Meet", text: "Pick a time that works around your classes." },
      { title: "Follow up", text: "Check in on progress and adjust your plan together." },
    ],
  },
};