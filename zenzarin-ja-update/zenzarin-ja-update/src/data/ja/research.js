import { research as en, methods as methodsEn } from '../research.js';

const translations = [
  {
    role: '学部生リサーチアシスタント',
    lab: 'Nora Sharkasi教授 研究室',
    institution: '東京国際大学',
    period: '2026年8月〜現在',
    topic: 'データベースとビッグデータ分析',
    description:
      '査読付き国際学会での発表を目指す、教員主導のデータベース・ビッグデータ分析の研究プロジェクトに参加しています。',
    target: '国際学会 · 東京 · 2027年夏',
    status: '進行中',
  },
];

export const research = en.map((r, i) => ({ ...r, ...translations[i] }));

// Course titles stay in English (official names of the English-medium programme).
export const methods = methodsEn;
