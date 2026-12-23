import { awards as en, beyond as beyondEn } from '../awards.js';

const translations = [
  { title: '成績優秀者 授業料50%減免奨学金', by: '東京国際大学', when: '2023〜2027年（全8学期）' },
  { title: 'JASSO 留学生学習奨励費', by: 'JASSO（日本学生支援機構）', when: '2023〜2024年' },
  { title: 'HSC試験でGPA 5.00 / 5.00（満点）', by: 'ダッカ教育委員会', when: '2021年' },
  { title: 'CDF奨学金試験 表彰・証書', by: 'Career Development Foundation（ダッカ）' },
  { title: '学業優秀賞（証書・メダル）', by: '中等学校' },
  { title: 'ボランティア功労メダル', by: '中等学校' },
];
export const awards = en.map((a, i) => ({ ...a, ...translations[i] }));

const beyondTranslations = [
  {
    role: 'グラフィックデザイン・広報委員',
    org: 'TIU データサイエンス＆アナリティクス部',
    period: '2024年〜現在',
    text: '大学イベントの広報物やデジタルコンテンツをデザイン。',
  },
  {
    role: 'セールスアドバイザー',
    org: 'H&M（東京都江東区）',
    period: '2024年12月〜2025年12月',
    text: '多文化チームの一員として、多言語のお客様への接客を担当。',
  },
];
export const beyond = beyondEn.map((b, i) => ({ ...b, ...beyondTranslations[i] }));
