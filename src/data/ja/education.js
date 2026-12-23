import { degree as en, schools as schoolsEn } from '../education.js';

const areaNames = ['データ・テクノロジー', 'ビジネス・グローバル経済', '社会・文化'];

// Course titles stay in English (official names of the English-medium programme).
export const degree = {
  ...en,
  title: '学士（デジタルビジネス＆イノベーション）',
  school: '東京国際大学',
  track: '英語学位プログラム（E-Track）',
  period: '2023年4月〜2027年3月（卒業見込み）',
  gpaNote: '7学期終了時点の累積GPA（最終成績は2027年1月に確定予定）',
  bestSemester: { ...en.bestSemester, label: '2026年春学期' },
  subjects: en.subjects.map((s, i) => ({ ...s, area: areaNames[i] ?? s.area })),
  scholarships: ['成績優秀者 授業料50%減免（全8学期）', 'JASSO 留学生学習奨励費（2023〜2024年）'],
};

const schoolTranslations = [
  { title: 'HSC（後期中等教育修了資格）理系', school: 'Central Women’s College（ダッカ）', period: '2019〜2021年' },
  { title: 'SSC（中等教育修了資格）理系', school: 'Faridabad High School（ダッカ）', period: '2018〜2019年' },
];

export const schools = schoolsEn.map((s, i) => ({ ...s, ...schoolTranslations[i] }));
