import { img } from '../site'
export default {
    slug: "rpd-degree",
    name: "RPD Degree",
    logo: "/images/rpd-logo.webp",
    contact: { phone: "+91 00000 00000", email: "info@yourdomain.org" },

    // Enabled pages (Main is always available)
    pages: [
        "about", "academics", "student-corner", "facilities",
        "placements", "admissions", "iqac", "student-information", "organisational-structure", "academic-resources",
        "department", "student-guidance"
    ],

    main: {
        hero: {
            image: "",                       // empty falls back to the default arcade image
            line1: "Rani Parvati Devi College of",
            line2: "Arts and Commerce (Autonomous)",
            text: "Degree programmes in arts, commerce and computer applications at the Society’s first college.",
        },
        quickLinks: [
            { icon: "book", title: "Academics", text: "Programmes and course combinations.", page: "academics" },
            { icon: "download", title: "Student Information", text: "Circulars, forms and results.", page: "student-information" },
            { icon: "briefcase", title: "Placements", text: "Recruiters and career support.", page: "placements" },
            { icon: "award", title: "Admissions", text: "Eligibility, process and fees.", page: "admissions" },
        ],
        message: {
            role: "Principal",
            name: "Principal Name",
            photo: "",
            text: "A short message from the principal goes here.",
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
            { icon: "book", title: "Library", image: img.arcade },
            { icon: "flask", title: "Science Laboratories", image: img.arcade },
            { icon: "mic", title: "Auditorium", image: img.arcade },
        ],
    },
    about: {
        hero: {
            image: "",                       // empty falls back to the default arcade image
            line1: "A Legacy",
            line2: "Since 1966",
            text: "One line about the college goes here.",
        },
        intro: [
            "First paragraph about the college.",
            "Second paragraph about the college.",
        ],
        introImage: "",                    // empty falls back to the gazebo image
        milestones: [
            { year: "1966", title: "GSS Science College", text: "Bifurcated from RPD College." },
            { year: "1966", title: "GSS Science College", text: "Bifurcated from RPD College." },
            { year: "1966", title: "GSS Science College", text: "Bifurcated from RPD College." },
            { year: "1966", title: "GSS Science College", text: "Bifurcated from RPD College." },
            { year: "1966", title: "GSS Science College", text: "Bifurcated from RPD College." },
            // ...more
        ],
        vision: "Placeholder: the college's vision statement.",
        mission: "Placeholder: the college's mission statement.",
        message: {
            quote: "Placeholder: a short statement from the Principal.",
            text: "Placeholder: the Principal's message.",
            name: "Principal Name",
            role: "Principal, GSS College",
            photo: "",
        },
    },
    structure: {
        hero: {
            image: "",                       // empty falls back to the default arcade image
            line1: "A Legacy",
            line2: "Since 1966",
            text: "One line about the college goes here.",
        },
        message: {
            quote: "Placeholder: a short statement from the Principal.",
            text: "Placeholder: the Principal's message.",
            name: "Principal Name",
            role: "Principal, GSS College",
            photo: "",
        },
        management: [
            { name: "Member Name", role: "Chairperson", photo: "" },
            { name: "Member Name", role: "Secretary", photo: "" },
            { name: "Member Name", role: "Member", photo: "" },
            { name: "Member Name", role: "Member", photo: "" },
        ],
        academicLeadership: [
            { name: "Name", role: "Vice Principal", photo: "" },
            { name: "Name", role: "Dean, Academics", photo: "" },
            { name: "Name", role: "HOD", photo: "" },
            { name: "Name", role: "HOD", photo: "" },
        ],
        policies: [
            { title: "Code of conduct", type: "PDF", file: "s" },   // empty file hides the Download link
            { title: "Procedures", type: "PDF", file: "s" },
            { title: "Policies & ethics", type: "PDF", file: "s" },
            { title: "Anti-ragging policy", type: "PDF", file: "s" },
            // ...more
        ],
    },
    departments: [
        {
            slug: "department-1",
            name: "English",
            overview: "The Department of English introduces students to literature from around the world, covering poetry, drama, fiction and prose. Through close reading, discussions and writing, students develop critical thinking and effective communication skills valuable across careers.",
            image: "",
            facilities: [
                { icon: "book-open", title: "Library", image: "" },
                { icon: "presentation", title: "Auditorium", image: "" },
            ],
            faculty: [
                {
                    name: "Miss Rita V. Banagar",
                    role: "Assistant Professor & Head, Department of English",
                    detail: "M.A. (English), B.Ed., UGC NET, K-SET",
                    photo: ""
                },
                {
                    name: "Miss Snehal K. Chougule",
                    role: "Assistant Professor",
                    detail: "M.A. (English), B.Ed.",
                    photo: ""
                },
            ],
            activities: [],
        },
        {
            slug: "department-2",
            name: "Kannada",
            overview: "The Department of Kannada explores the richness of Kannada language and literature, from classical texts to modern writing. Students develop a deeper understanding of the language and the cultural heritage of the region.",
            image: "",
            facilities: [
                { icon: "book-open", title: "Library", image: "" },
                { icon: "presentation", title: "Auditorium", image: "" },
            ],
            faculty: [
                {
                    name: "Dr. H.B. Kolkar",
                    role: "Associate Professor & Head, Department of Kannada",
                    detail: "M.A., B.Ed., Ph.D., NET, PGDC in Linguistics",
                    photo: ""
                },
                {
                    name: "Mrs. Indira P. Holkar",
                    role: "Lecturer",
                    detail: "M.A., B.Ed., KSET, NET",
                    photo: ""
                },
            ],
            activities: [],
        },
        {
            slug: "department-3",
            name: "Marathi",
            overview: "The Department of Marathi introduces students to Marathi literature, language and traditions. Teaching combines the study of literary works with attention to language, helping students appreciate Marathi as both an art and a living tradition.",
            image: "",
            facilities: [
                { icon: "book-open", title: "Library", image: "" },
                { icon: "presentation", title: "Auditorium", image: "" },
            ],
            faculty: [
                {
                    name: "Miss Lata Kanbarkar",
                    role: "Lecturer",
                    detail: "M.A. (Marathi), B.Ed.",
                    photo: ""
                },
                {
                    name: "Mr. Parasu D. Gawade",
                    role: "Lecturer",
                    detail: "M.A., B.Ed., MPA (Master in Performing Dramatics – Theatre Arts)",
                    photo: ""
                },
            ],
            activities: [],
        },
        {
            slug: "department-4",
            name: "Hindi",
            overview: "The Department of Hindi offers students a grounding in Hindi language and literature across poetry, prose and drama. Students develop fluency and literary insight in one of India's most widely spoken languages.",
            image: "",
            facilities: [
                { icon: "book-open", title: "Library", image: "" },
                { icon: "presentation", title: "Auditorium", image: "" },
            ],
            faculty: [
                {
                    name: "Mrs. Roopa Japtisanadi",
                    role: "Assistant Professor & Head, Department of Hindi",
                    detail: "M.A., B.Ed., Ph.D. (Pursuing)",
                    photo: ""
                },
            ],
            activities: [],
        },
        {
            slug: "department-5",
            name: "History",
            overview: "The Department of History helps students understand how the past has shaped the present, from ancient civilisations to the modern world. Students learn to read sources critically, evaluate evidence and form well-argued perspectives.",
            image: "",
            facilities: [
                { icon: "book-open", title: "Library", image: "" },
                { icon: "presentation", title: "Auditorium", image: "" },
            ],
            faculty: [
                {
                    name: "Mr. Ajay Hiremath",
                    role: "Lecturer",
                    detail: "M.A., SLET, Diploma in Epigraphy",
                    photo: ""
                },
            ],
            activities: [],
        },
        {
            slug: "department-6",
            name: "Political Science",
            overview: "The Department of Political Science examines how power, government and public institutions work in India and around the world. Students study political ideas, constitutions and current affairs, preparing them to engage thoughtfully as informed citizens.",
            image: "",
            facilities: [
                { icon: "book-open", title: "Library", image: "" },
                { icon: "presentation", title: "Auditorium", image: "" },
            ],
            faculty: [
                {
                    name: "Shri Abhijeet Patil",
                    role: "Assistant Professor & Head, Department of Political Science",
                    detail: "M.A., NET, K-SET, MH-SET",
                    photo: ""
                },
            ],
            activities: [],
        },
        {
            slug: "department-7",
            name: "Sociology",
            overview: "The Department of Sociology studies society, how communities form, how institutions shape everyday life and how social change happens. Students learn to examine familiar social patterns through fresh analytical perspectives.",
            image: "",
            facilities: [
                { icon: "book-open", title: "Library", image: "" },
                { icon: "presentation", title: "Auditorium", image: "" },
            ],
            faculty: [
                {
                    name: "Dr. Sharmila B. Sambhaji",
                    role: "Assistant Professor",
                    detail: "M.A., B.Ed., Ph.D., NET",
                    photo: ""
                },
            ],
            activities: [],
        },
        {
            slug: "department-8",
            name: "Economics",
            overview: "The Department of Economics introduces students to how individuals, businesses and governments make choices about resources. Students develop a clear understanding of economic principles and learn to apply them to real-world issues in India and the wider economy.",
            image: "",
            facilities: [
                { icon: "book-open", title: "Library", image: "" },
                { icon: "presentation", title: "Auditorium", image: "" },
            ],
            faculty: [
                {
                    name: "Dr. Prasanna B. Joshi",
                    role: "Assistant Professor",
                    detail: "M.A. (Economics), P.G.D.C.A.",
                    photo: ""
                },
                {
                    name: "Mr. Jyotiba Bachikar",
                    role: "Assistant Professor",
                    detail: "M.A. (Economics)",
                    photo: ""
                },
            ],
            activities: [],
        },
        {
            slug: "department-9",
            name: "Geography",
            overview: "The Department of Geography explores the relationship between people and the physical world, from landforms and climate to population and settlement. Students learn to read maps, analyse places and understand environmental challenges facing communities today.",
            image: "",
            facilities: [
                { icon: "book-open", title: "Library", image: "" },
                { icon: "presentation", title: "Auditorium", image: "" },
            ],
            faculty: [
                {
                    name: "Dr. Abhay M. Patil",
                    role: "Assistant Professor & Head, Department of Geography",
                    detail: "M.A., Ph.D.",
                    photo: ""
                },
                {
                    name: "Dr. M.S. Kurni",
                    role: "Assistant Professor",
                    detail: "M.A., B.Ed., PGDE, Ph.D.",
                    photo: ""
                },
                {
                    name: "Dr. S.I. Kittali",
                    role: "Assistant Professor",
                    detail: "M.A., B.Ed., M.Phil.",
                    photo: ""
                },
            ],
            activities: [],
        },
        {
            slug: "department-10",
            name: "Commerce",
            overview: "The Department of Commerce gives students a solid foundation in accounting, finance, taxation and business practice. The programme prepares students for careers in business, banking and finance, as well as further professional studies.",
            image: "",
            facilities: [
                { icon: "book-open", title: "Library", image: "" },
                { icon: "presentation", title: "Auditorium", image: "" },
            ],
            faculty: [],
            activities: [],
        },
        {
            slug: "department-11",
            name: "Business Administration (BBA)",
            overview: "The Department of Business Administration prepares students to understand and manage organisations through studies in management, marketing, finance and human resources. The three-year BBA programme combines business theory with practical exposure, including an industry-level project in the fifth semester. It prepares students for employment, entrepreneurship and further studies such as MBA, M.Com, CA, CS and competitive examinations like IAS and KPSC.",
            image: "",
            facilities: [
                { icon: "book-open", title: "Library", image: "" },
                { icon: "presentation", title: "Auditorium", image: "" },
            ],
            faculty: [
                {
                    name: "Shri S.S. Shimangoudar",
                    role: "Head, Department of Business Administration",
                    detail: "B.Sc., PGDM, LLB (Spl.)",
                    photo: ""
                },
                {
                    name: "Miss Sonal Dilip Kalburgi",
                    role: "Assistant Professor",
                    detail: "B.Com, MBA (Finance), UGC NET (Management), M.Com (External)",
                    photo: ""
                },
                {
                    name: "Shri Nandakeshwar V. Hiremath",
                    role: "Assistant Professor",
                    detail: "MBA",
                    photo: ""
                },
            ],
            activities: [],
        },
    ],
    departmentsHero: { image: "", line1: "Our", line2: "Departments", text: "One line about the departments." },
    studentCornerHero: { image: "", line1: "Student", line2: "Corner", text: "One line about student life." },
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
            { category: "Events", date: "Oct 08", title: "Srujan 2026: Where Student Talent Takes the Spotlight", image: "", link: "" },
            { category: "News", date: "Sep 21", title: "News headline goes here", image: "", link: "" },
            { category: "Clubs", date: "Sep 14", title: "News headline goes here", image: "", link: "" },
            // ...more; each item's category must match one in newsCategories
        ],
    },
    // Add inside each college's data file, next to main, about, structure, departments and studentCorner
    placements: {
        about: {
            text: "The Placement Cell connects RPD students with employers and prepares them for the move from campus to career. It supports students from their first application to their final interview, through recruitment drives, training and industry interaction.",
            image: "",                              // empty falls back to a default image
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
            { icon: "users", title: "Soft Skills", text: "Communication and personality development training" },
            { icon: "target", title: "Aptitude", text: "Training and practice tests for placement drives." },
        ],
    },
    placementsHero: { image: "", line1: "Career", line2: "Placements", text: "One line about placements." },
    // Add inside each college's data file, next to main, about, structure, departments, studentCorner and placements

    admissions: {
        // Why Rani Parveti Devi College?
        why: [
            {
                icon: "landmark",
                title: "Heritage Campus",
                text: "8+ decades of science education since 1944."
            },
            {
                icon: "flask",
                title: "Practical Learning",
                text: "Well-equipped classrooms, libraries and field visits."
            },
            {
                icon: "users",
                title: "Dedicated Faculty",
                text: "Qualified faculty who guide every student."
            },
        ],

        // Eligibility
        eligibilityNote: "Minimum qualifications for each programme at RPD.",
        eligibility: [
            {
                programme: "B.A.",
                qualification: "Pass in PUC II / 10+2 (any stream: Arts, Commerce or Science) from the Karnataka PU Board or an equivalent recognised board",
                criteria: "Merit in qualifying exam",
                intake: "To be announced"
            },
            {
                programme: "B.Com",
                qualification: "Pass in PUC II / 10+2 (any stream) from the Karnataka PU Board or an equivalent recognised board",
                criteria: "Merit in qualifying exam",
                intake: "To be announced"
            },
            {
                programme: "B.B.A.",
                qualification: "Pass in PUC II / 10+2 (Arts, Commerce or Science), or an equivalent such as a Government-recognised 2-year job-oriented diploma or a 3-year polytechnic diploma",
                criteria: "Merit in qualifying exam",
                intake: "To be announced"
            },
        ],

        // Admission Process
        process: [
            {
                title: "Apply",
                text: "Fill in the online application form."
            },
            {
                title: "Submit documents",
                text: "Bring originals and copies for review."
            },
            {
                title: "Verification",
                text: "The college checks your application."
            },
            {
                title: "Pay fees",
                text: "Pay the fees to confirm your seat."
            },
        ],

        // Documents Required
        documents: [
            {
                title: "Marks cards",
                text: "Originals and attested copies."
            },
            {
                title: "Transfer certificate",
                text: "From your previous institution."
            },
            {
                title: "Identity proof",
                text: "Aadhaar or another valid ID."
            },
            {
                title: "Photographs",
                text: "Recent passport-size photos."
            },
            {
                title: "Caste certificate",
                text: "Required for reserved categories."
            },
            {
                title: "Migration certificate",
                text: "For students from other boards."
            },
        ],

        // Fees Information
        feesNote: "Fee details will be announced by the college.",
        feeFile: "",
        fees: [
            {
                programme: "B.A.",
                tuition: "To be announced",
                other: "To be announced",
                total: "To be announced"
            },
            {
                programme: "B.Com",
                tuition: "To be announced",
                other: "To be announced",
                total: "To be announced"
            },
            {
                programme: "B.B.A.",
                tuition: "To be announced",
                other: "To be announced",
                total: "To be announced"
            },
        ],
    },

    admissionsHero: { image: "", line1: "Admissions", line2: "2026-27", text: "One line about admissions." },
    iqacHero: { image: "", line1: "Internal Quality", line2: "Assurance Cell", text: "One line about the IQAC." },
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
            { icon: "book", title: "Library", category: "Academic", image: "" },
            { icon: "flask", title: "Science Laboratories", category: "Laboratories", image: "" },
            { icon: "mic", title: "Auditorium", category: "Student Spaces", image: "" },
            { icon: "trophy", title: "Sports Grounds", category: "Sports", image: "" },
            { icon: "presentation", title: "Seminar Halls", category: "Academic", image: "" },
            { icon: "compass", title: "Gardens", category: "Student Spaces", image: "" },
            // ...more
        ],
    },
    facilitiesHero: { image: "", line1: "Campus", line2: "Facilities", text: "One line about the campus." },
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
    studentInformationHero: { image: "", line1: "Student", line2: "Information", text: "One line about student resources." },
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
    academicResourcesHero: { image: "", line1: "Academic", line2: "Resources", text: "One line about academic resources." },
    academicsHero: { image: "", line1: "Academics", line2: "at RPD", text: "Programmes offered, course combinations and certificate courses." },
    academics: {
        programmes: [
            {
                icon: "flask",
                category: "Degree",
                title: "Bachelor of Arts (B.A.)",
                text: "Science degree with laboratory-based learning.",
                image: "",
                description: "Humanities and social sciences, with language options. Placeholder — a fuller description of the programme, its structure and outcomes.",
                details: [
                    { label: "Duration", value: "To be confirmed" },
                    { label: "Eligibility", value: "Pre-university" },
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
                image: "",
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
                image: "",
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
                    { label: "Eligibility", value: "Pre-university" },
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
                    { label: "Eligibility", value: "Pre-university" },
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
                    { label: "Eligibility", value: "Pre-university" },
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
                    { label: "Eligibility", value: "Pre-university" },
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

    guidanceHero: { image: "", line1: "Guidance", line2: "& Mentoring", text: "Support for every stage of college life, from academics to careers." },
    // Add inside each college's data file, next to main, about, structure, departments, studentCorner, placements, admissions, iqac, facilities and studentInformation

    guidance: {
        // How We Support You
        support: [
            {
                icon: "book",
                title: "Academic Mentoring",
                text: "Personal guidance from faculty at every stage."
            },
            {
                icon: "users",
                title: "Counselling",
                text: "Support for academic and personal concerns."
            },
            {
                icon: "briefcase",
                title: "Career Guidance",
                text: "Sessions with counsellors to plan your next step."
            },
            {
                icon: "target",
                title: "Entrance Examination Guidance",
                text: "Preparation support for CA, CS and other exams."
            },
            {
                icon: "award",
                title: "Student Welfare",
                text: "Scholarships, safety committees and wellness facilities."
            },
        ],

        // Getting Support
        process: [
            {
                title: "Reach out",
                text: "Tell your mentor or the guidance cell what you need."
            },
            {
                title: "Meet",
                text: "Pick a time that works around your classes."
            },
            {
                title: "Follow up",
                text: "Check in on progress and adjust your plan together."
            },
        ],
    },

};