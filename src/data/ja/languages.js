import { languages as en, englishCefr as cefrEn } from '../languages.js';

const translations = [
  { name: 'ベンガル語', level: '母語' },
  {
    name: '英語',
    level: 'スピーキングC1 · リーディング／ライティングB2',
    note: 'IELTS Academic 6.5（スピーキング7.0）、TOEIC L&R 880',
  },
  { name: '日本語', level: '中級', note: '東京国際大学で中級日本語1まで履修' },
  { name: 'ヒンディー語・ウルドゥー語', level: '日常会話', note: 'リスニング・スピーキング' },
];
export const languages = en.map((l, i) => ({ ...l, ...translations[i] }));

const skills = ['リスニング', 'リーディング', 'スピーキング（発表）', 'スピーキング（やり取り）', 'ライティング'];
export const englishCefr = cefrEn.map((c, i) => ({ ...c, skill: skills[i] ?? c.skill }));

export const digitalSkills = [
  'Python（授業）',
  'Microsoft Word・Excel・PowerPoint',
  'Canva',
  '視覚教材・授業教材の作成',
  'プロモーション用コンテンツ',
];
