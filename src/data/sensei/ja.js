// Japanese teacher portfolio (/ja/sensei/). Same order as the lists in en.js.
import * as en from './en.js';
import { profile as profileJa } from '../ja/profile.js';
import { degree as degreeJa, schools } from '../ja/education.js';
import { languages as languagesJa, englishCefr } from '../ja/languages.js';
import { awards, beyond as beyondJa } from '../ja/awards.js';

export const profile = {
  ...en.profile,
  name: profileJa.name,
  firstName: profileJa.firstName,
  lastName: profileJa.lastName,
  nameSep: profileJa.nameSep,
  university: profileJa.university,
  location: profileJa.location,
  lastUpdated: profileJa.lastUpdated,
  title: 'アシスタント・ティーチャー · 英語教育 · 日本でのフルタイムALT職を希望',
  about: [
    '東京国際大学デジタルビジネス＆イノベーション専攻の4年生で、2027年3月に卒業予定です。日本とバングラデシュで5年以上、教育・個別指導・メンタリング・異文化教育に携わってきました。',
    '現在は、Beyondia International School 柏の葉でアシスタント・ティーチャー、ISA Japanでグループリーダー兼ティーチング・アシスタントとして働いています。楽しく参加型で誰も取り残さない授業を通じて、生徒が英語に自信を持てるようサポートすることに情熱を持っています。',
    '卒業後は、日本でのフルタイムの外国語指導助手（ALT）職を希望しています。',
  ],
  interests: ['ALT職', '幼児・児童教育', '英語コミュニケーション', '異文化教育'],
  stats: [
    { value: '5+', label: '年以上の教育・指導経験' },
    { value: '880', label: 'TOEIC L&R（990点満点）' },
    { value: '7.0', label: 'IELTS スピーキング' },
    { value: '1–6', label: '歳の子どもを現在指導中' },
  ],
};

export const news = [
  { date: '2026年8月', text: 'Nora Sharkasi教授の研究室に、学部生リサーチアシスタントとして参加しました。' },
  { date: '2026年6月', text: 'IELTS Academic 総合6.5（スピーキング7.0）を取得。' },
  { date: '2026年5月', text: 'TOEIC Listening & Reading 880点を取得。' },
  { date: '2026年春学期', text: '学期GPA 3.83。' },
  { date: '2026年3月', text: 'Beyondia International School 柏の葉で、ナーサリー／プレクラスのアシスタント・ティーチャーとして勤務を開始。' },
];

const stageLabels = { pre: 'ナーサリー・プレK', primary: '小学校', junior: '中学校', senior: '高校・Oレベル' };
export const stages = en.stages.map((s) => ({ ...s, label: stageLabels[s.id] }));

const teachingTranslations = [
  {
    role: 'アシスタント・ティーチャー（ナーサリー／プレクラス）',
    period: '2026年3月〜現在',
    place: '千葉県柏市若柴',
    tag: '英語で保育を行うインターナショナル・プリスクール',
    learners: '1〜6歳（日本、日中、中国、フランスにルーツをもつ子どもたち）',
    points: [
      '多文化のナーサリー・プレキンダーガーテンの子どもたちへの英語による指導をサポート。',
      '年齢に合った遊び中心の授業で担任をサポートし、初期リテラシーと話す自信を育てています。',
      '先生方と協力し、多言語の教室でコミュニケーションと自信を引き出す活動を作成。',
      '日々の教室サポートと個別の声かけで、子どもたちの成長を支えています。',
    ],
  },
  {
    role: 'グループリーダー兼ティーチング・アシスタント',
    period: '2024年5月〜現在',
    place: '全国のプログラム',
    tag: 'イングリッシュ・イマージョン',
    learners: '中高生のグループ',
    points: [
      '全国で行われる英語イマージョンの文化・語学プログラムで生徒グループを引率。',
      '担当の先生と毎日の運営を調整し、授業が円滑に進むようサポート。',
      'さまざまな国籍の生徒の積極的な参加を促し、言葉と文化の橋渡しを担当。',
    ],
  },
  {
    role: 'アシスタント・ティーチャー（英語・数学）',
    org: 'バングラデシュ・ダッカ',
    period: '2019年2月〜2022年9月',
    place: '教室',
    tag: 'Oレベル',
    learners: 'Oレベルの生徒',
    points: [
      '英語と数学の授業をサポート。',
      'カリキュラムの到達目標に沿った教材やワークシートを作成。',
      '追加の学習支援が必要な生徒を個別にサポート。',
    ],
  },
  {
    role: '家庭教師（英語・数学）',
    org: 'バングラデシュ・ダッカ',
    period: '2018年〜2022年',
    place: 'マンツーマン',
    tag: '1〜5年生',
    learners: '小学1〜5年生',
    points: [
      '一人ひとりの学習レベルに合わせて指導計画を作成。',
      '4年間の継続的なマンツーマン指導で、生徒の上達を支援。',
      '進捗報告と学習アドバイスを通じて、保護者と定期的に連絡。',
    ],
  },
];
export const teaching = en.teaching.map((t, i) => ({ ...t, ...teachingTranslations[i] }));

export const skills = [
  { title: '授業・指導', items: ['クラス運営', '幼児・児童向けの指導計画', 'マンツーマン指導', '年齢・レベルに合わせた教材調整'] },
  { title: 'コミュニケーション', items: ['異文化コミュニケーション', 'チームでの協働', 'メンタリング', '子どもへの根気強くわかりやすい指導'] },
  { title: 'リーダーシップ', items: ['ISA Japanでのグループリーダー経験', '生徒グループの調整', '担任の先生の日常業務サポート'] },
  { title: '制作・事務スキル', items: ['Canva', 'Microsoft PowerPoint', 'Microsoft Word・Excel', '視覚教材', '授業教材'] },
];

export const availability = [
  { label: 'パートタイム', text: '現在、留学生ビザで認められた就労時間内で勤務可能です。' },
  { label: 'フルタイム', text: '2027年3月の卒業後から勤務可能です（適切な就労ビザの取得が条件）。' },
];

export const degree = {
  ...degreeJa,
  subjects: [
    { ...en.degree.subjects[0], area: '英語力' },
    { ...en.degree.subjects[1], area: '主な履修科目' },
  ],
};

export const languages = languagesJa.map((l, i) =>
  i === 2 ? { ...l, level: '日常会話・中級', note: '東京国際大学で中級日本語1まで履修。2023年から日本で生活・就労' } : l,
);

export const digitalSkills = ['Canva', 'Microsoft PowerPoint', 'Microsoft Word・Excel', '視覚教材の作成', '授業教材の作成'];

export const beyond = [
  ...beyondJa,
  {
    ...en.beyond[en.beyond.length - 1],
    role: '学部生リサーチアシスタント',
    org: '東京国際大学 Nora Sharkasi教授 研究室',
    period: '2026年8月〜現在',
    text: '査読付き国際学会（東京・2027年夏）での発表を目指す、データベース・ビッグデータ分析の研究プロジェクトに参加。',
  },
];

export { schools, englishCefr, awards };
