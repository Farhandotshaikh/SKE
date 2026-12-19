import { img } from '../site'
export default {
    slug: "rpd-puc",
    name: "RPD PUC",
    logo: "/images/rpd-logo.webp",
    contact: { phone: "+91 00000 00000", email: "info@yourdomain.org" },

    // Enabled pages (Main is always available)
    pages: [
        "about", "academics", "student-corner", "facilities",
        "admissions", "student-information", "organisational-structure",
        "department", "academic-resources", "student-guidance", "exam-prep"
    ],

    main: {
        hero: {
            image: "",                       // empty falls back to the default arcade image
            line1: "Rani Parvati Devi PU College",
            line2: "of Arts and Commerce",
            text: "Pre-university study in arts and commerce, with guidance for what comes next.",
        },
        quickLinks: [
            { icon: "book", title: "Academics", text: "Programmes and course combinations.", page: "academics" },
            { icon: "download", title: "Student Information", text: "Circulars, forms and results.", page: "student-information" },
            { icon: "briefcase", title: "Placements", text: "Recruiters and career support.", page: "placements" },
            { icon: "award", title: "Admissions", text: "Eligibility, process and fees.", page: "admissions" },
        ],
        message: {
            quote: "We welcome every student to a holistic and exciting journey towards realising their potential",
            text: "Rani Parvati Devi PU College offers Arts and Commerce under the two-year PU course of the Department of Pre-University Education, Karnataka. Teaching is in English, with a Kannada-medium division in Arts, and Computer Science has been offered in Commerce since 2015–16. Our qualified faculty and consistent PU Board results reflect our commitment to academic excellence. Prizes, scholarships and fee concessions support deserving students on their journey.",
            name: "Smt. S. S. Bijapure",
            role: "PRINCIPAL, RPD PU COLLEGE",
            photo: "",
        },
        programmes: [
            { icon: "award", title: "PUC Arts", text: "Humanities and Social Sciences", page: "academics" },
            { icon: "award", title: "PUC Commerce", text: "Commerce studies, with Computer Science as an option", page: "academics" },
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
            line1: "About",
            line2: "RPD PUC",
            text: "A pre-university college of the South Konkan Education Society.",
        },
        intro: [
            "Rani Parvati Devi College of Arts & Commerce is one of the institutions of the South Konkan Education Society (SKE Society), which runs a full range of educational institutions in Belagavi. The Society was formed in 1944 at Sawantwadi by a group of people from the Konkan region who believed education was the key to developing both individuals and society. Its first institution, Rani Parvati Devi College, was founded in 1945 and named after its first patron, the late Rajmata of Sawantwadi. In 1948 the college moved to Belagavi, into the summer palace of Raja Patwardhan of Jamakhandi in the quiet suburb of Tilakwadi.",
            "In 1966, on Karnatak University's recommendation, the college was divided into Rani Parvati Devi College of Arts and Govindram Seksaria Science College. A Commerce wing followed in 1995, and the college took its present name. Today, the PU college offers Arts and Commerce in English medium, with a Kannada-medium division in Arts. Dedicated faculty, spacious classrooms, a rich library and a 30-acre green campus make it a place where students grow in every way",
        ],
        introImage: "",                    // empty falls back to the gazebo image
        milestones: [
            { year: "1944", title: "SKE Society Founded", text: "Formed at Sawantwadi by educators from the Konkan region" },
            { year: "1945", title: "RPD College Established", text: "The Society's first institution, offering Arts and Science." },
            { year: "1948", title: "Move to Belagavi", text: "Housed in the Patwardhan summer palace, Tilakwadi" },
            { year: "1966", title: "Arts College Formed", text: "Split from the Science college on Karnatak University's advice" },
            { year: "1995", title: "Commerce Wing", text: "Added Commerce and took its present name" },
            // ...more
        ],
        vision: "Placeholder: the college's vision statement.",
        mission: "Placeholder: the college's mission statement.",
        message: {
            quote: "We welcome every student to a holistic and exciting journey towards realising their potential",
            text: "Rani Parvati Devi PU College offers Arts and Commerce under the two-year PU course of the Department of Pre-University Education, Karnataka. Teaching is in English, with a Kannada-medium division in Arts, and Computer Science has been offered in Commerce since 2015–16. Our qualified faculty and consistent PU Board results reflect our commitment to academic excellence. Prizes, scholarships and fee concessions support deserving students on their journey.",
            name: "Smt. S. S. Bijapure",
            role: "PRINCIPAL, RPD PU COLLEGE",
            photo: "",
        },
    },
    structure: {
        hero: {
            image: "",                       // empty falls back to the default arcade image
            line1: "Organisational",
            line2: "Structure",
            text: "How College is Led, Managed and Governed.",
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
            slug: "department-1",                    // used by the filter chip and the URL hash
            name: "Department 1",                    // chip label (the overview heading uses the same name)
            overview: "Placeholder: a short overview of the department, its focus and its teaching approach.",
            image: "",                               // empty falls back to a default image
            facilities: [
                { icon: "flask", title: "Laboratory", image: "" },
                { icon: "book", title: "Library corner", image: "" },
                { icon: "presentation", title: "Seminar room", image: "" },
            ],
            faculty: [
                { name: "Faculty Name", role: "Designation", detail: "One-line detail.", photo: "" },
                { name: "Faculty Name", role: "Designation", detail: "One-line detail.", photo: "" },
                { name: "Faculty Name", role: "Designation", detail: "One-line detail.", photo: "" },
                { name: "Faculty Name", role: "Designation", detail: "One-line detail.", photo: "" },
            ],
            activities: [
                { icon: "users", title: "Activity title", text: "Placeholder: short description." },
                { icon: "award", title: "Achievement title", text: "Placeholder: short description." },
                { icon: "trophy", title: "Achievement title", text: "Placeholder: short description." },
            ],
        },
        {
            slug: "department-2",
            name: "Department 2",
            overview: "Placeholder: a short overview of the department, its focus and its teaching approach.",
            image: "",
            facilities: [
                { icon: "flask", title: "Laboratory", image: "" },
                { icon: "book", title: "Library corner", image: "" },
                { icon: "presentation", title: "Seminar room", image: "" },
            ],
            faculty: [
                { name: "Faculty Name", role: "Designation", detail: "One-line detail.", photo: "" },
                { name: "Faculty Name", role: "Designation", detail: "One-line detail.", photo: "" },
                { name: "Faculty Name", role: "Designation", detail: "One-line detail.", photo: "" },
                { name: "Faculty Name", role: "Designation", detail: "One-line detail.", photo: "" },
            ],
            activities: [
                { icon: "users", title: "Activity title", text: "Placeholder: short description." },
                { icon: "award", title: "Achievement title", text: "Placeholder: short description." },
                { icon: "trophy", title: "Achievement title", text: "Placeholder: short description." },
            ],
        },
        {
            slug: "department-3",
            name: "Department 3",
            overview: "Placeholder: a short overview of the department, its focus and its teaching approach.",
            image: "",
            facilities: [
                { icon: "flask", title: "Laboratory", image: "" },
                { icon: "book", title: "Library corner", image: "" },
                { icon: "presentation", title: "Seminar room", image: "" },
            ],
            faculty: [
                { name: "Faculty Name", role: "Designation", detail: "One-line detail.", photo: "" },
                { name: "Faculty Name", role: "Designation", detail: "One-line detail.", photo: "" },
                { name: "Faculty Name", role: "Designation", detail: "One-line detail.", photo: "" },
                { name: "Faculty Name", role: "Designation", detail: "One-line detail.", photo: "" },
            ],
            activities: [
                { icon: "users", title: "Activity title", text: "Placeholder: short description." },
                { icon: "award", title: "Achievement title", text: "Placeholder: short description." },
                { icon: "trophy", title: "Achievement title", text: "Placeholder: short description." },
            ],
        },
        {
            slug: "department-4",
            name: "Department 4",
            overview: "Placeholder: a short overview of the department, its focus and its teaching approach.",
            image: "",
            facilities: [
                { icon: "flask", title: "Laboratory", image: "" },
                { icon: "book", title: "Library corner", image: "" },
                { icon: "presentation", title: "Seminar room", image: "" },
            ],
            faculty: [
                { name: "Faculty Name", role: "Designation", detail: "One-line detail.", photo: "" },
                { name: "Faculty Name", role: "Designation", detail: "One-line detail.", photo: "" },
                { name: "Faculty Name", role: "Designation", detail: "One-line detail.", photo: "" },
                { name: "Faculty Name", role: "Designation", detail: "One-line detail.", photo: "" },
            ],
            activities: [
                { icon: "users", title: "Activity title", text: "Placeholder: short description." },
                { icon: "award", title: "Achievement title", text: "Placeholder: short description." },
                { icon: "trophy", title: "Achievement title", text: "Placeholder: short description." },
            ],
        },
        {
            slug: "department-5",
            name: "Department 5",
            overview: "Placeholder: a short overview of the department, its focus and its teaching approach.",
            image: "",
            facilities: [
                { icon: "flask", title: "Laboratory", image: "" },
                { icon: "book", title: "Library corner", image: "" },
                { icon: "presentation", title: "Seminar room", image: "" },
            ],
            faculty: [
                { name: "Faculty Name", role: "Designation", detail: "One-line detail.", photo: "" },
                { name: "Faculty Name", role: "Designation", detail: "One-line detail.", photo: "" },
                { name: "Faculty Name", role: "Designation", detail: "One-line detail.", photo: "" },
                { name: "Faculty Name", role: "Designation", detail: "One-line detail.", photo: "" },
            ],
            activities: [
                { icon: "users", title: "Activity title", text: "Placeholder: short description." },
                { icon: "award", title: "Achievement title", text: "Placeholder: short description." },
                { icon: "trophy", title: "Achievement title", text: "Placeholder: short description." },
            ],
        },
        {
            slug: "department-6",
            name: "Department 6",
            overview: "Placeholder: a short overview of the department, its focus and its teaching approach.",
            image: "",
            facilities: [
                { icon: "flask", title: "Laboratory", image: "" },
                { icon: "book", title: "Library corner", image: "" },
                { icon: "presentation", title: "Seminar room", image: "" },
            ],
            faculty: [
                { name: "Faculty Name", role: "Designation", detail: "One-line detail.", photo: "" },
                { name: "Faculty Name", role: "Designation", detail: "One-line detail.", photo: "" },
                { name: "Faculty Name", role: "Designation", detail: "One-line detail.", photo: "" },
                { name: "Faculty Name", role: "Designation", detail: "One-line detail.", photo: "" },
            ],
            activities: [
                { icon: "users", title: "Activity title", text: "Placeholder: short description." },
                { icon: "award", title: "Achievement title", text: "Placeholder: short description." },
                { icon: "trophy", title: "Achievement title", text: "Placeholder: short description." },
            ],
        },
    ],
    departmentsHero: { image: "", line1: "Our", line2: "Departments", text: "Choose a department to see its faculty, facilities, activities and achievements." },
    studentCornerHero: { image: "", line1: "Student", line2: "Corner", text: "Activities, news and events from across campus life at RPD PUC." },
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
    // Add inside each college's data file, next to main, about, structure, departments, studentCorner 

    admissions: {
        why: [
            {
                icon: "landmark",
                title: "A Heritage Campus",
                text: "A 30-acre green campus in Belagavi, since 1945.",
            },
            {
                icon: "languages",
                title: "Choice of Medium",
                text: "Arts in English or Kannada medium.",
            },
            {
                icon: "users",
                title: "Dedicated Faculty",
                text: "Qualified teachers who guide every student.",
            },
        ],

        eligibilityNote: "Admission to I PUC is open to students who have passed SSLC (Class 10) or an equivalent examination.",

        eligibility: [
            {
                programme: "Arts",
                qualification: "SSLC / Class 10 pass from the Karnataka board or an equivalent recognised board",
                criteria: "Merit in qualifying exam",
                intake: "00",
            },
            {
                programme: "Commerce",
                qualification: "SSLC / Class 10 pass from the Karnataka board or an equivalent recognised board",
                criteria: "Merit in qualifying exam",
                intake: "00",
            },
        ],

        process: [
            {
                title: "Apply",
                text: "Fill in the application form and choose your stream.",
            },
            {
                title: "Submit Documents",
                text: "Bring originals and copies for review.",
            },
            {
                title: "Verification",
                text: "The college checks your documents and eligibility.",
            },
            {
                title: "Pay Fees",
                text: "Pay the fees to confirm your seat.",
            },
        ],

        documents: [
            {
                title: "SSLC Marks Card",
                text: "Original and attested copies.",
            },
            {
                title: "Transfer Certificate",
                text: "From the school last attended.",
            },
            {
                title: "Identity Proof",
                text: "Aadhaar or another valid ID.",
            },
            {
                title: "Photographs",
                text: "Recent passport-size photos.",
            },
            {
                title: "Caste & Income Certificate",
                text: "Required for reserved categories and scholarships.",
            },
            {
                title: "Migration / Eligibility Certificate",
                text: "For students from CBSE, ICSE or other boards.",
            },
        ],

        feesNote: "Fees for the 2026–27 academic year. Amounts are yet to be announced.",

        feeFile: "",

        fees: [
            {
                programme: "Arts",
                tuition: "To be announced",
                other: "To be announced",
                total: "To be announced",
            },
            {
                programme: "Commerce",
                tuition: "To be announced",
                other: "To be announced",
                total: "To be announced",
            },
        ],
    },

    admissionsHero: { image: "", line1: "Admissions", line2: "2026-27", text: "Everything you need to apply to RPD PUC." },
    // Add inside each college's data file, next to main, about, structure, departments, studentCorner, placements and admissions
    facilitiesHero: { image: "", line1: "Campus", line2: "Facilities", text: "Select a facility to read more about it." },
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
    studentInformationHero: { image: "", line1: "Student", line2: "Information", text: "Official documents and notices, all in one place." },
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
    academicResourcesHero: { image: "", line1: "Academic", line2: "Resources", text: "Syllabus, time tables, the academic calendar and model question papers in one place." },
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
    academics: {
        programmes: [
            {
                icon: "flask",
                category: "Pre-University",
                title: "PUC Arts",
                text: "RPD PUC",
                image: "",
                description: "Humanities and Social Sciences, in English or Kannada medium.",
                details: [
                    { label: "Duration", value: "To be confirmed" },
                    { label: "Eligibility", value: "SSLC" },
                    { label: "Affiliation", value: "To be confirmed" },
                    { label: "Medium of instruction", value: "To be confirmed" },
                ],
                syllabusFile: "s",
            },
            {
                icon: "compass",
                category: "Pre-University",
                title: "PUC Commerce",
                text: "RPD PUC",
                image: "",
                description: "A strong base in accounting, business and economics",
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
                title: "Our Departments",
                text: "RPD PUC",
                image: "",
                description: "Meet our faculty across Arts, Commerce and Languages",
                details: [
                    { label: "Duration", value: "To be confirmed" },
                    { label: "Eligibility", value: "To be confirmed" },
                    { label: "Affiliation", value: "To be confirmed" },
                    { label: "Medium of instruction", value: "To be confirmed" },
                ],
                syllabusFile: "s",
            },
        ],


        combinationsNote: "Choose a combination based on the path you want to follow after PUC. All students also study English and one second language.",
        combinations: [
            {
                name: "Arts",
                programme: "Pre-University",
                subjects: [
                    "History",
                    "Economics",
                    "Political Science",
                    "Sociology",
                ],
                duration: "2 years",
                description: "Explore society, history, economics and political systems through a humanities-focused curriculum.",
                details: [
                    { label: "Duration", value: "2 years" },
                    { label: "Eligibility", value: "SSLC" },
                    { label: "Further study & careers", value: "To be confirmed by the college." },
                ],
                syllabusFile: null,
            },
            {
                name: "Commerce – Statistics",
                programme: "Pre-University",
                subjects: [
                    "Economics",
                    "Business Studies",
                    "Accountancy",
                    "Statistics",
                ],
                duration: "2 years",
                description: "Build a foundation in business, finance, accounting and statistical concepts.",
                details: [
                    { label: "Duration", value: "2 years" },
                    { label: "Eligibility", value: "SSLC" },
                    { label: "Further study & careers", value: "To be confirmed by the college." },
                ],
                syllabusFile: null,
            },
            {
                name: "Commerce – Computer Science",
                programme: "Pre-University",
                subjects: [
                    "Economics",
                    "Business Studies",
                    "Accountancy",
                    "Computer Science",
                ],
                duration: "2 years",
                description: "Combine commerce fundamentals with practical computing and computer science skills.",
                details: [
                    { label: "Duration", value: "2 years" },
                    { label: "Eligibility", value: "SSLC" },
                    { label: "Further study & careers", value: "To be confirmed by the college." },
                ],
                syllabusFile: null,
            },
        ],

        certificates: [
            {
                icon: "languages",
                title: "Kannada Medium Division",
                text: "Arts taught fully in Kannada for Kannada-medium students.",
            },
            {
                icon: "award",
                title: "Scholarships & Prizes",
                text: "Prizes, free-ships and fee concessions for eligible students.",
            },
            {
                icon: "computer",
                title: "Computer Science in Commerce",
                text: "Practical computing skills, offered since 2015–16.",
            },
        ],

        explore: [
            {
                icon: "users",
                title: "Departments",
                text: "Faculty, facilities, activities and achievements.",
                page: "department",
            },
            {
                icon: "book",
                title: "Academic Resources",
                text: "Syllabus, timetables, academic calendar and model question papers.",
                page: "academic-resources",
            },
        ],

    },
    academicsHero: { image: "", line1: "Academics", line2: "at RPD", text: "Programmes offered, course combinations and certificate courses." },
    // Add inside each college's data file, next to main, about, structure, departments, studentCorner, placements, admissions, iqac, facilities and studentInformation

    guidance: {
        // How We Support You
        support: [
            {
                icon: "book",
                title: "Academic Mentoring",
                text: "Personal guidance from faculty at every stage.",
            },
            {
                icon: "users",
                title: "Counselling",
                text: "Support for academic and personal concerns.",
            },
            {
                icon: "briefcase",
                title: "Career Guidance",
                text: "Sessions with counsellors to plan your next step.",
            },
            {
                icon: "target",
                title: "Entrance Examination Guidance",
                text: "Preparation support for CA, CS and other exams.",
            },
            {
                icon: "award",
                title: "Student Welfare",
                text: "Scholarships, safety committees and wellness facilities.",
            },
        ],

        // Getting Support
        process: [
            {
                title: "Reach out",
                text: "Tell your mentor or the guidance cell what you need.",
            },
            {
                title: "Meet",
                text: "Pick a time that works around your classes.",
            },
            {
                title: "Follow up",
                text: "Check in on progress and adjust your plan together.",
            },
        ],
    },

    guidanceHero: { image: "", line1: "Guidance", line2: "& Mentoring", text: "Support for every stage of college life, from academics to careers." },

    // Add inside each college's data file, next to main, about, structure, departments, studentCorner, placements, admissions, iqac, facilities, studentInformation, guidance, academicResources and academics
    examPrep: {
        // Exams We Cover: 4 cards in a row on desktop
        exams: [
            { icon: "target", title: "CET", text: "Placeholder: coverage and batches." },
            { icon: "flask", title: "NEET", text: "Placeholder: coverage and batches." },
            { icon: "cpu", title: "JEE", text: "Placeholder: coverage and batches." },
            { icon: "award", title: "NDA", text: "Placeholder: coverage and batches." },
        ],

        // Testing & Assessment: the indigo cards
        assessment: [
            { icon: "download", title: "Regular tests", text: "Placeholder: test schedule and format." },
            { icon: "target", title: "Performance tracking", text: "Placeholder: how progress is reviewed." },
            { icon: "users", title: "Mentoring", text: "Placeholder: one-to-one guidance." },
        ],

        // Resources: an empty file hides that row's Download link
        resourcesNote: "Study material and past papers.",
        resources: [
            { title: "Study material — Subject", type: "PDF", file: "" },
            { title: "Previous year paper", type: "PDF", file: "" },
            { title: "Mock test paper", type: "PDF", file: "" },
            // ...more
        ],
    },
    examPrepHero: { image: "", line1: "Exam", line2: "Preparation", text: "Structured preparation for CET, NEET, JEE and NDA alongside PUC." },
};