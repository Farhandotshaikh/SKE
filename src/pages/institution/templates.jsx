// src/pages/institution/templates.jsx

import About from "./About";
import OrgStructure from "./OrgStructure";
import Department from "./Department";
import StudentCorner from "./StudentCorner";
import Placements from "./Placements";
import Admissions from "./Admissions";
import IQAC from "./IQAC";
import Facilities from "./Facilities";
import StudentInformation from "./StudentInformation";
import AcademicResources from "./AcademicResources";
import Academics from "./Academics";
import Guidance from "./Guidance";
import ExamPrep from "./ExamPrep";

// Add each template here as its design arrives, e.g. { about: About, academics: Academics }
export const TEMPLATES = { about: About, "organisational-structure": OrgStructure,   department: Department,   "student-corner": StudentCorner, placements: Placements, admissions: Admissions, iqac: IQAC, facilities: Facilities, "student-information": StudentInformation, "academic-resources": AcademicResources, academics: Academics,   "student-guidance": Guidance,   "exam-prep": ExamPrep, };