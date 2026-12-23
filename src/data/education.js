export const degree = {
  title: 'B.Sc. Digital Business & Innovation',
  school: 'Tokyo International University',
  track: 'English-medium programme (E-Track)',
  period: 'Apr 2023 – Mar 2027 (expected)',
  gpa: 3.35,
  gpaMax: 4,
  gpaNote: 'Cumulative, after seven semesters (final grades due January 2027)',
  bestSemester: { gpa: 3.83, label: 'Spring 2026' },
  // Grade is optional — courses without one show "—".
  subjects: [
    {
      area: 'Data & technology',
      courses: [
        { name: 'Big Data and Analytics', grade: 'A' },
        { name: 'Database and Big Data', grade: 'A−' },
        { name: 'Foundations of Python', grade: 'A' },
        { name: 'AI & Machine Learning for Decision Making' },
        { name: 'Text Mining & Deep Learning' },
      ],
    },
    {
      area: 'Business & global economy',
      courses: [
        { name: 'Digital Marketing', grade: 'A' },
        { name: 'E-business & Payment Systems', grade: 'A' },
        { name: 'Business and Social Impact', grade: 'A−' },
        { name: 'Digital Business Strategies' },
        { name: 'Global Supply Chain Management' },
        { name: 'Food Value Chain and Sustainability' },
      ],
    },
    {
      area: 'Society & culture',
      courses: [
        { name: 'Japan and the Islamic World', grade: 'A' },
        { name: 'Introduction to the Islamic World' },
      ],
    },
  ],
  scholarships: [
    '50% merit-based tuition reduction — all eight semesters',
    'JASSO Honors Scholarship (2023 – 2024)',
  ],
};

export const schools = [
  {
    title: 'Higher Secondary Certificate (HSC), Science',
    school: 'Central Women’s College, Dhaka',
    period: '2019 – 2021',
    result: 'GPA 5.00 / 5.00',
    perfect: true,
  },
  {
    title: 'Secondary School Certificate (SSC), Science',
    school: 'Faridabad High School, Dhaka',
    period: '2018 – 2019',
    result: 'GPA 4.50 / 5.00',
  },
];
