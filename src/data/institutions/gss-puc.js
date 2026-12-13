import { img } from '../site'
export default {
    slug: "gss-puc",
    name: "Govindram Seksaria PU Science College",
    logo: "/images/gss-logo.webp",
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
            line1: "Govindram Seksaria PU",
            line2: "Science College",
            text: "Pre-university study with focused preparation for CET, NEET, JEE and NDA.",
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
            line1: "A Legacy",
            line2: "Since 1966",
            text: "One line about the college goes here.",
        },
        intro: [
            "Govindram Seksaria Science (familiar as GSS) College is known for quality education and the all-round development of students. The College regards itself as an academic community where scholars, both students and teachers, have the freedom and responsibility to communicate, imbibe and enlarge mankind’s store of knowledge. It stands for academic excellence and endeavors to create an environment, which generates love for learning, habits of critical thought and effective communication.",
            "The college thereby aims to equip its students with an intellectual, social and ethical outlook that will make them productive members of society. Our effort in this direction has been appreciated by the National Assessment and Accreditation Council (NAAC), which awarded ‘GRADE A’ to our institution March 2016 after re-accreditation in the 3rd Cycle.",
        ],
        introImage: "",                    // empty falls back to the gazebo image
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
            text: "The Placement Cell connects GSS students with employers and prepares them for the move from campus to career. It supports students from their first application to their final interview, through recruitment drives, training and industry interaction.",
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
            { icon: "users", title: "Soft Skills", text: "Communication and personality development training." },
            { icon: "target", title: "Aptitude", text: "Training and practice tests for placement drives." },
        ],
    },
    placementsHero: { image: "", line1: "Career", line2: "Placements", text: "One line about placements." },
    // Add inside each college's data file, next to main, about, structure, departments, studentCorner and placements
    admissions: {
        // "Why GSS College?": the heading uses the college name automatically
        why: [
            { icon: "landmark", title: "A Heritage Campus", text: "Part of the SKE Society since 1966." },
            { icon: "flask", title: "Practical Learning", text: "Laboratory-based science education." },
            { icon: "users", title: "Dedicated Faculty", text: "Placeholder: faculty mentoring and support." },
        ],

        // Eligibility table
        eligibilityNote: "Placeholder criteria, to be confirmed by the college.",
        eligibility: [
            { programme: "B.Sc.", qualification: "SSLC", criteria: "To be confirmed", intake: "00" },
            { programme: "Certificate Courses", qualification: "To be confirmed", criteria: "To be confirmed", intake: "00" },
        ],

        // Admission Process: the 01, 02, 03... numbers are generated from the order
        process: [
            { title: "Apply", text: "Fill in the application form." },
            { title: "Submit documents", text: "Hand in the required documents." },
            { title: "Verification", text: "The college reviews your application." },
            { title: "Pay fees", text: "Confirm your place." },
        ],

        // Documents Required
        documents: [
            { title: "Marks cards", text: "Placeholder: originals and copies." },
            { title: "Transfer certificate", text: "Placeholder: from previous institution." },
            { title: "Identity proof", text: "Placeholder: accepted documents." },
            { title: "Photographs", text: "Placeholder: number and size." },
            { title: "Caste certificate", text: "Placeholder: where applicable." },
            { title: "Migration certificate", text: "Placeholder: where applicable." },
        ],

        // Fees Information
        feesNote: "Amounts below are placeholders.",
        feeFile: "",                                  // PDF path; an empty value hides "Download fee structure"
        fees: [
            { programme: "B.Sc.", tuition: "₹ 00,000", other: "₹ 0,000", total: "₹ 00,000" },
            { programme: "Certificate Courses", tuition: "₹ 0,000", other: "₹ 000", total: "₹ 0,000" },
        ],
    },
    admissionsHero: { image: "", line1: "Admissions", line2: "2026-27", text: "One line about admissions." },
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
    iqacHero: { image: "", line1: "Internal Quality", line2: "Assurance Cell", text: "One line about the IQAC." },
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
    studentInformationHero: { image: "", line1: "Student", line2: "Information", text: "One line about student resources." },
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
    academicResourcesHero: { image: "", line1: "Academic", line2: "Resources", text: "One line about academic resources." },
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
                title: "PUC Science",
                text: "Science degree with laboratory-based learning.",
                image: "",
                description: "Science stream with CET, NEET, JEE and NDA preparation. Placeholder — a fuller description of the programme, its structure and outcomes.",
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
                programme: "Pre-University",
                subjects: ["Subject", "Subject", "Subject"],
                duration: "0 years",
                description: "Placeholder: what this combination focuses on and who it suits.",
                details: [
                    { label: "Duration", value: "To be confirmed" },
                    { label: "Eligibility", value: "SSLC" },
                    { label: "Further study & careers", value: "To be confirmed" },
                ],
                syllabusFile: "s",
            },
            {
                name: "Combination 2",
                programme: "Pre-University",
                subjects: ["Subject", "Subject", "Subject"],
                duration: "0 years",
                description: "Placeholder: what this combination focuses on and who it suits.",
                details: [
                    { label: "Duration", value: "To be confirmed" },
                    { label: "Eligibility", value: "SSLC" },
                    { label: "Further study & careers", value: "To be confirmed" },
                ],
                syllabusFile: "s",
            },
            {
                name: "Combination 3",
                programme: "Pre-University",
                subjects: ["Subject", "Subject", "Subject"],
                duration: "0 years",
                description: "Placeholder: what this combination focuses on and who it suits.",
                details: [
                    { label: "Duration", value: "To be confirmed" },
                    { label: "Eligibility", value: "SSLC" },
                    { label: "Further study & careers", value: "To be confirmed" },
                ],
                syllabusFile: "s",
            },
            {
                name: "Combination 4",
                programme: "Pre-University",
                subjects: ["Subject", "Subject", "Subject"],
                duration: "0 years",
                description: "Placeholder: what this combination focuses on and who it suits.",
                details: [
                    { label: "Duration", value: "To be confirmed" },
                    { label: "Eligibility", value: "SSLC" },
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
    academicsHero: { image: "", line1: "Academics", line2: "at GSS", text: "Programmes offered, course combinations and certificate courses." },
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
    guidanceHero: { image: "", line1: "Guidance", line2: "& Mentoring", text: "Support for every stage of college life, from academics to careers." },
};