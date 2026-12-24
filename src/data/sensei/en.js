// Teacher portfolio (/sensei/), taken from the teaching CV. Japanese version: ja.js
// (same order as these lists).
import { profile as base } from '../profile.js';
import { degree as academicDegree, schools } from '../education.js';
import { languages as academicLanguages, englishCefr } from '../languages.js';
import { awards, beyond as academicBeyond } from '../awards.js';

export const profile = {
  ...base,
  title: 'Assistant Teacher · English educator · seeking a full-time ALT position in Japan',
  about: [
    'I am a final-year Digital Business & Innovation student at Tokyo International University, graduating in March 2027, with over five years of teaching, tutoring, mentoring and cross-cultural education experience across Japan and Bangladesh.',
    'I currently work as an Assistant Teacher at Beyondia International School Kashiwanoha and as a Group Leader and Teaching Assistant at ISA Japan. I am passionate about helping students develop confidence in English through engaging, interactive and inclusive learning experiences.',
    'I am seeking a full-time Assistant Language Teacher (ALT) position in Japan following graduation.',
  ],
  interests: ['ALT positions', 'Young learners', 'English communication', 'Cross-cultural education'],
  stats: [
    { value: '5+', label: 'years teaching & tutoring' },
    { value: '880', label: 'TOEIC L&R, out of 990' },
    { value: '7.0', label: 'IELTS Speaking' },
    { value: '1–6', label: 'ages I teach now' },
  ],
};

export const news = [
  { date: 'Aug 2026', text: 'Joined Prof. Dr. Nora Sharkasi’s lab as an undergraduate research assistant.' },
  { date: 'Jun 2026', text: 'IELTS Academic 6.5 overall, Speaking 7.0.' },
  { date: 'May 2026', text: 'TOEIC Listening & Reading: 880 / 990.' },
  { date: 'Spring 2026', text: 'Semester GPA 3.83.' },
  { date: 'Mar 2026', text: 'Started as Assistant Teacher (Nursery / Pre Class) at Beyondia International School Kashiwanoha.' },
];

export const stages = [
  { id: 'pre', label: 'Nursery & Pre-K' },
  { id: 'primary', label: 'Primary' },
  { id: 'junior', label: 'Junior high' },
  { id: 'senior', label: 'Senior high / O-Level' },
];

export const teaching = [
  {
    role: 'Assistant Teacher, Nursery / Pre Class',
    org: 'Beyondia International School Kashiwanoha',
    period: 'Mar 2026 – Present',
    place: 'Wakashiba, Kashiwa, Chiba',
    tag: 'English-medium international preschool',
    stages: ['pre'],
    learners: 'Ages 1–6, Japanese, Chinese-Japanese, Chinese and French backgrounds',
    points: [
      'Support English-medium instruction for multicultural nursery and pre-kindergarten students.',
      'Assist lead teachers in delivering play-based, age-appropriate lessons that build early literacy and speaking confidence.',
      'Collaborate with teachers to create engaging activities that encourage communication and confidence in multilingual classrooms.',
      'Provide day-to-day classroom support and one-on-one attention to help young learners thrive.',
    ],
  },
  {
    role: 'Group Leader & Teaching Assistant',
    org: 'ISA Japan',
    period: 'May 2024 – Present',
    place: 'Programmes across Japan',
    tag: 'English immersion',
    stages: ['junior', 'senior'],
    learners: 'Junior & senior high student groups',
    points: [
      'Lead student groups through English-immersion cultural and language programmes across Japan.',
      'Coordinate daily programme logistics with lead teachers to ensure smooth class operations.',
      'Facilitate active participation from students of diverse nationalities, bridging language and cultural gaps.',
    ],
  },
  {
    role: 'Assistant Teacher (English & Mathematics)',
    org: 'Dhaka, Bangladesh',
    period: 'Feb 2019 – Sep 2022',
    place: 'Classroom',
    tag: 'O-Level',
    stages: ['senior'],
    learners: 'O-Level students',
    points: [
      'Supported classroom instruction in English and Mathematics.',
      'Developed teaching materials and worksheets aligned to curriculum learning outcomes.',
      'Delivered targeted one-to-one support for students needing additional academic guidance.',
    ],
  },
  {
    role: 'Private Tutor (English & Mathematics)',
    org: 'Dhaka, Bangladesh',
    period: '2018 – 2022',
    place: 'One-on-one',
    tag: 'Grades 1–5',
    stages: ['primary'],
    learners: 'Grade 1–5 students',
    points: [
      'Tailored lesson plans to individual learning levels.',
      'Supported student progress across four years of consistent one-on-one tutoring.',
      'Maintained regular parent communication with progress reports and study recommendations.',
    ],
  },
];

export const skills = [
  {
    title: 'Classroom & teaching',
    items: ['Classroom management', 'Lesson planning for young learners', 'One-on-one tutoring', 'Adapting materials to ages and proficiency levels'],
  },
  {
    title: 'Communication',
    items: ['Cross-cultural communication', 'Team collaboration', 'Mentoring', 'Patient, clear instruction with children'],
  },
  {
    title: 'Leadership',
    items: ['Group leading with ISA Japan', 'Coordinating student groups', 'Supporting lead teachers in daily operations'],
  },
  {
    title: 'Creative & productivity',
    items: ['Canva', 'Microsoft PowerPoint', 'Microsoft Word & Excel', 'Visual teaching aids', 'Lesson materials'],
  },
];

export const availability = [
  { label: 'Part-time', text: 'Currently available within permitted student visa working hours.' },
  { label: 'Full-time', text: 'Available following graduation in March 2027, subject to obtaining the appropriate work visa.' },
];

export const degree = {
  ...academicDegree,
  subjects: [
    {
      area: 'English proficiency',
      courses: [
        { name: 'TOEIC Listening & Reading (May 2026)', grade: '880' },
        { name: 'IELTS Academic, overall (Jun 2026)', grade: '6.5' },
        { name: 'IELTS Speaking', grade: '7.0' },
        { name: 'IELTS Listening', grade: '6.5' },
        { name: 'IELTS Reading', grade: '6.5' },
        { name: 'IELTS Writing', grade: '6.5' },
      ],
    },
    {
      area: 'Key coursework',
      courses: ['Digital Business Strategies', 'Digital Marketing', 'Statistics', 'Global Supply Chain Management', 'Project Management'].map((name) => ({ name })),
    },
  ],
};

export const languages = academicLanguages.map((l) =>
  l.name === 'Japanese'
    ? { ...l, level: 'Conversational / Intermediate', note: 'Through Intermediate Japanese 1 at TIU; living and working in Japan since 2023' }
    : l,
);

export const digitalSkills = ['Canva', 'Microsoft PowerPoint', 'Microsoft Word & Excel', 'Visual teaching aids', 'Lesson materials'];

// Club and retail work come from the academic lists; research is added here.
export const beyond = [
  ...academicBeyond,
  {
    role: 'Undergraduate Research Assistant',
    org: 'Prof. Dr. Nora Sharkasi’s Lab, TIU',
    period: 'Aug 2026 – Present',
    text: 'Contributes to a faculty-led database and big data analytics research project targeting a peer-reviewed international conference (Tokyo, summer 2027).',
  },
];

export { schools, englishCefr, awards };
