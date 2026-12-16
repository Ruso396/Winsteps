const PROGRAMME_CATEGORIES = [
  'Career Guidance & Counselling',
  'Skill Development & Enrichment Programmes',
  'Emerging & In-Demand Skill Programmes',
  'Customised Learning Programmes',
  'School & Institutional Partnerships',
];

const GALLERY_CATEGORIES = [
  'School Drive',
  'Workshop',
  'Counselling',
  'Seminar',
  'Student Activity',
];

const ENQUIRY_TYPES = ['Parent', 'Student / Individual Learner', 'School'];
const DELIVERY_MODES = ['Offline', 'Live Online', 'Institutional Partnerships'];
const ENQUIRY_STATUSES = ['New', 'Contacted', 'Enrolled'];

const programmesSeed = [
  // 1. Career Guidance & Counselling
  {
    title: 'Career Interest, Aptitude & Personality Assessment',
    slug: 'career-interest-aptitude-personality-assessment',
    category: 'Career Guidance & Counselling',
    summary:
      'Specialised guidance for students (Classes 8–12) combining scientific psychometric profiling with 1-on-1 expert interpretation to uncover strengths and build personalised career roadmaps.',
    target_group: 'Students (Classes 8–12) & Parents',
    delivery_mode: 'Offline / Live Online',
    highlights: [
      'Career Interest, Aptitude & Personality Assessment',
      'Personalised Career Roadmaps',
      'Parent–Student Career Counselling',
    ],
    is_published: 1,
    sort_order: 1,
  },
  {
    title: 'Academic Stream, Subject & Emerging Career Planning',
    slug: 'academic-stream-subject-emerging-career-planning',
    category: 'Career Guidance & Counselling',
    summary:
      'Structured advisory helping Class 8–10 and Class 11–12 learners choose the right academic streams and subject combinations aligned with fast-evolving industry demand.',
    target_group: 'Students (Classes 8–12)',
    delivery_mode: 'Offline / Live Online',
    highlights: [
      'Academic Stream & Subject Selection',
      'Emerging Careers & Industry Insights',
      'Personalised Career Roadmaps',
    ],
    is_published: 1,
    sort_order: 2,
  },
  {
    title: 'Higher Education, College & Course Guidance',
    slug: 'higher-education-college-course-guidance',
    category: 'Career Guidance & Counselling',
    summary:
      'Dedicated mentoring for Class 11–12 students and parents covering undergraduate pathways, competitive entrance timelines, course selection, and institution shortlisting.',
    target_group: 'Students (Classes 11–12) & Parents',
    delivery_mode: 'Offline / Live Online',
    highlights: [
      'Higher Education, College & Course Guidance',
      'Parent–Student Career Counselling',
      'Emerging Careers & Industry Insights',
    ],
    is_published: 1,
    sort_order: 3,
  },

  // 2. Skill Development & Enrichment Programmes
  {
    title: 'Phonics, Reading & Spoken English Mastery',
    slug: 'phonics-reading-spoken-english-mastery',
    category: 'Skill Development & Enrichment Programmes',
    summary:
      'Structured language enrichment for children and school students building strong reading fluency, pronunciation, vocabulary, and everyday spoken confidence.',
    target_group: 'Children & School Students (Ages 5–15)',
    delivery_mode: 'Offline / Live Online',
    highlights: [
      'Phonics, Reading & Spoken English',
      'Public Speaking & Communication Skills',
      'Leadership, Confidence & Personality Development',
    ],
    is_published: 1,
    sort_order: 4,
  },
  {
    title: 'Abacus, Mental Maths & Logical Reasoning',
    slug: 'abacus-mental-maths-logical-reasoning',
    category: 'Skill Development & Enrichment Programmes',
    summary:
      'Structured programmes for children and students designed to sharpen calculation speed, analytical thinking, concentration, and problem-solving agility.',
    target_group: 'Children & Students (Ages 6–14)',
    delivery_mode: 'Offline / Live Online',
    highlights: [
      'Abacus, Mental Maths & Vedic Maths',
      'Logical Reasoning & Critical Thinking',
      'Structured Speed & Accuracy Drills',
    ],
    is_published: 1,
    sort_order: 5,
  },
  {
    title: 'Coding, AI Awareness & Student Leadership',
    slug: 'coding-ai-awareness-student-leadership',
    category: 'Skill Development & Enrichment Programmes',
    summary:
      'Future-focused enrichment combining computational thinking, responsible AI awareness, effective communication, and stage confidence for school learners.',
    target_group: 'Students (Classes 4–10)',
    delivery_mode: 'Offline / Live Online',
    highlights: [
      'Coding & Computational Thinking',
      'AI Awareness & Digital Literacy',
      'Public Speaking & Communication Skills',
      'Leadership, Confidence & Personality Development',
    ],
    is_published: 1,
    sort_order: 6,
  },

  // 3. Emerging & In-Demand Skill Programmes
  {
    title: 'Artificial Intelligence, Practical AI Tools & Digital Skills',
    slug: 'artificial-intelligence-practical-ai-tools-digital-skills',
    category: 'Emerging & In-Demand Skill Programmes',
    summary:
      'Customised courses and add-on learning introducing learners to practical AI workflows, prompt engineering, and essential digital fluency for academic and career readiness.',
    target_group: 'Students (Classes 8–12) & Individual Learners',
    delivery_mode: 'Offline / Live Online',
    highlights: [
      'Artificial Intelligence & Practical AI Tools',
      'Technology Awareness & Digital Skills',
      'Digital Creativity & Content Creation',
    ],
    is_published: 1,
    sort_order: 7,
  },
  {
    title: 'Robotics, STEM Education & Coding App Development',
    slug: 'robotics-stem-education-coding-app-development',
    category: 'Emerging & In-Demand Skill Programmes',
    summary:
      'Hands-on STEM and software creation modules where students build interactive logic, prototype mobile/web apps, and solve real-world engineering challenges.',
    target_group: 'Students & Individual Learners (Ages 10–18)',
    delivery_mode: 'Offline / Live Online',
    highlights: [
      'Robotics & STEM Education',
      'Coding & App Development',
      'Design Thinking & Innovation',
    ],
    is_published: 1,
    sort_order: 8,
  },
  {
    title: 'Financial Literacy, Entrepreneurship & Design Thinking',
    slug: 'financial-literacy-entrepreneurship-design-thinking',
    category: 'Emerging & In-Demand Skill Programmes',
    summary:
      'Practical add-on learning empowering young minds with money management fundamentals, entrepreneurial thinking, creative problem solving, and digital content skills.',
    target_group: 'Students (Classes 7–12) & Individual Learners',
    delivery_mode: 'Offline / Live Online',
    highlights: [
      'Financial Literacy & Entrepreneurship',
      'Design Thinking & Innovation',
      'Digital Creativity & Content Creation',
    ],
    is_published: 1,
    sort_order: 9,
  },

  // 4. Customised Learning Programmes
  {
    title: 'Individual & Small-Group Personalised Training',
    slug: 'individual-small-group-personalised-training',
    category: 'Customised Learning Programmes',
    summary:
      'Flexible, personalised, goal-oriented learning across age groups with custom pacing, dedicated mentor attention, and age-appropriate curriculum design.',
    target_group: 'Children, Students & Individual Learners',
    delivery_mode: 'Offline / Live Online',
    highlights: [
      'Individual & Small-Group Training',
      'Age-Appropriate Learning Modules',
      'Customised Training for Specific Learning Goals',
    ],
    is_published: 1,
    sort_order: 10,
  },
  {
    title: 'Foundation, Advanced & Value-Added Courses',
    slug: 'foundation-advanced-value-added-courses',
    category: 'Customised Learning Programmes',
    summary:
      'Modular learning tracks tailored from beginner foundation levels to advanced mastery, plus specialised add-on modules aligned with learner objectives.',
    target_group: 'All Age Groups & Individual Learners',
    delivery_mode: 'Offline / Live Online',
    highlights: [
      'Foundation & Advanced-Level Courses',
      'Specialised Add-On & Value-Added Courses',
      'Age-Appropriate Learning Modules',
    ],
    is_published: 1,
    sort_order: 11,
  },
  {
    title: 'Short-Term Skill Development Workshops & Goal Labs',
    slug: 'short-term-skill-development-workshops-goal-labs',
    category: 'Customised Learning Programmes',
    summary:
      'Intensive weekend, vacation, and focused bootcamps designed for rapid upskilling, exam confidence, communication readiness, and specific learning targets.',
    target_group: 'Students & Individual Learners',
    delivery_mode: 'Offline / Live Online',
    highlights: [
      'Short-Term Skill Development Workshops',
      'Customised Training for Specific Learning Goals',
      'Individual & Small-Group Training',
    ],
    is_published: 1,
    sort_order: 12,
  },

  // 5. School & Institutional Partnerships
  {
    title: 'Campus Career Guidance & Student Counselling Initiatives',
    slug: 'campus-career-guidance-student-counselling-initiatives',
    category: 'School & Institutional Partnerships',
    summary:
      'Educational and professional solutions for schools and institutions featuring structured campus career drives, aptitude assessments, and parent–student orientation.',
    target_group: 'Schools & Educational Institutions (Classes 8–12)',
    delivery_mode: 'Institutional Partnerships',
    highlights: [
      'Career Guidance & Student Counselling Initiatives',
      'Student Skill Development Programmes',
      'Campus Aptitude & Stream Orientation Drives',
    ],
    is_published: 1,
    sort_order: 13,
  },
  {
    title: 'School AI, Coding, Abacus & Enrichment Workshops',
    slug: 'school-ai-coding-abacus-enrichment-workshops',
    category: 'School & Institutional Partnerships',
    summary:
      'Turnkey in-school student enrichment integrating AI, Coding, Digital Literacy, Abacus, and Communication modules directly into the academic calendar.',
    target_group: 'Primary, Middle & High Schools',
    delivery_mode: 'Institutional Partnerships',
    highlights: [
      'Student Skill Development Programmes',
      'AI, Coding & Digital Literacy Workshops',
      'Abacus, Communication & Enrichment Programmes',
    ],
    is_published: 1,
    sort_order: 14,
  },
  {
    title: 'Faculty Development & Classroom Effectiveness Training',
    slug: 'faculty-development-classroom-effectiveness-training',
    category: 'School & Institutional Partnerships',
    summary:
      'High-impact capacity-building workshops for school educators focusing on modern pedagogy, classroom engagement, student psychology, and digital teaching tools.',
    target_group: 'School Principals, Faculty & Educators',
    delivery_mode: 'Institutional Partnerships',
    highlights: [
      'Faculty Development & Teacher Training',
      'Classroom Management & Teaching Effectiveness',
      'Institutional Academic Excellence Frameworks',
    ],
    is_published: 1,
    sort_order: 15,
  },
];

const announcementsSeed = [
  {
    title: 'Admissions Open: Classes 8–12 Career Counselling & Skill Batches',
    message:
      'New weekend & evening batches for Career Aptitude Profiling, Spoken English, Abacus, Coding & Practical AI Tools are now open in Offline & Live Online modes. Call or WhatsApp 9952107335.',
    badge_text: 'New Batches Open',
    is_active: 1,
  },
  {
    title: 'School Partnership Calendar 2026–27 Open for Campus Drives',
    message:
      'Schools can now schedule on-campus Career Guidance Drives, AI & Robotics Workshops, and Faculty Development Programmes.',
    badge_text: 'Schools & Institutions',
    is_active: 0,
  },
];

const gallerySeed = [
  {
    title: 'Classes 8–12 Campus Career Guidance Drive',
    category: 'School Drive',
    image_url: '/uploads/seed/school-drive.svg',
    caption:
      'Interactive stream selection and career roadmap orientation session conducted for high school students and parents.',
  },
  {
    title: 'Hands-On AI, Robotics & Coding Workshop',
    category: 'Workshop',
    image_url: '/uploads/seed/ai-workshop.svg',
    caption:
      'Students building computational thinking projects and exploring practical AI tools during a Winsteps Academy STEM bootcamp.',
  },
  {
    title: '1-on-1 Parent–Student Career Counselling',
    category: 'Counselling',
    image_url: '/uploads/seed/counselling.svg',
    caption:
      'Personalised psychometric aptitude review and higher education roadmap consultation with Winsteps Academy mentors.',
  },
  {
    title: 'Faculty Development & Teaching Effectiveness Seminar',
    category: 'Seminar',
    image_url: '/uploads/seed/faculty-seminar.svg',
    caption:
      'Educator workshop focusing on classroom management, active learning strategies, and student-centric pedagogy.',
  },
  {
    title: 'Public Speaking, Abacus & Student Enrichment Lab',
    category: 'Student Activity',
    image_url: '/uploads/seed/student-activity.svg',
    caption:
      'Young learners practicing stage communication, Vedic Maths speed drills, and collaborative team exercises.',
  },
];

const enquiriesSeed = [
  {
    enquiry_type: 'Parent',
    name: 'Karthik Subramanian',
    phone: '9840112233',
    email: 'karthik.s@example.com',
    city: 'Chennai',
    school_name: null,
    coordinator_name: null,
    interested_programme: 'Career Interest, Aptitude & Personality Assessment',
    preferred_mode: 'Offline',
    message: 'Looking for Class 10 stream selection and career assessment for my daughter.',
    status: 'New',
  },
  {
    enquiry_type: 'Student / Individual Learner',
    name: 'Ananya Krishnan',
    phone: '9789445566',
    email: 'ananya.k@example.com',
    city: 'Coimbatore',
    school_name: null,
    coordinator_name: null,
    interested_programme: 'Artificial Intelligence, Practical AI Tools & Digital Skills',
    preferred_mode: 'Live Online',
    message: 'Interested in weekend Live Online sessions on Practical AI Tools and Coding.',
    status: 'Contacted',
  },
  {
    enquiry_type: 'School',
    name: 'Meenakshi Sundaram',
    phone: '9443123456',
    email: 'principal@greenvalleyhigh.edu.in',
    city: 'Madurai',
    school_name: 'Green Valley Matriculation Hr. Sec. School',
    coordinator_name: 'Meenakshi Sundaram (Vice Principal)',
    interested_programme: 'Campus Career Guidance & Student Counselling Initiatives, Faculty Development & Classroom Effectiveness Training',
    preferred_mode: 'Institutional Partnerships',
    message: 'Requesting institutional proposal for Classes 9–12 career guidance drive and 2-day teacher training workshop.',
    status: 'Enrolled',
  },
];

module.exports = {
  PROGRAMME_CATEGORIES,
  GALLERY_CATEGORIES,
  ENQUIRY_TYPES,
  DELIVERY_MODES,
  ENQUIRY_STATUSES,
  programmesSeed,
  announcementsSeed,
  gallerySeed,
  enquiriesSeed,
};
