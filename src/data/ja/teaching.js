import { stages as stagesEn, teaching as en } from '../teaching.js';

const stageLabels = {
  pre: 'ナーサリー・プレK',
  primary: '小学校',
  junior: '中学校',
  senior: '高校・Oレベル',
  uni: '大学',
};
export const stages = stagesEn.map((s) => ({ ...s, label: stageLabels[s.id] ?? s.label }));

// Same order as the English list; `stages` (grid squares) are inherited.
const translations = [
  {
    role: 'アシスタント・ティーチャー（ナーサリー／プレK）',
    period: '2026年3月〜現在',
    place: '千葉県柏市 · パートタイム',
    tag: 'IB PYP候補校',
    learners: '1〜6歳、さまざまな文化的背景をもつ子どもたち',
    points: [
      'ナーサリー・プレキンダーガーテンの子どもたちへの英語指導をサポート。',
      '遊びと探究を軸にした授業で担任をサポートし、初期リテラシー・好奇心・話す自信を育てています。',
      '担任や他の先生と一緒に、多言語の教室でコミュニケーションが生まれるアクティビティの準備をサポート。',
    ],
  },
  {
    role: 'グループリーダー（グローバル・スタディーズ・プログラム）',
    period: '2024年5月〜現在',
    place: '全国の学校 · 40プログラム',
    tag: 'グローバル教育企画部',
    learners: '中高生6〜8人のグループ',
    points: [
      'リードファシリテーターと共に、自己発見・多様性・起業家精神・リーダーシップについてのディスカッションをリード。',
      'ロールモデルとして、自分の価値観や目標、経験、文化についてスピーチ。',
      '生徒が安心して自由に話せる場づくり。',
    ],
  },
  {
    role: 'スチューデント・アシスタント（J-Track 1年次ゼミ）',
    org: '東京国際大学',
    period: '2026年10月',
    place: '授業での交流',
    tag: 'E-Track教務課より選出',
    learners: '日本人の1年生',
    points: ['バングラデシュについて15〜20分の英語プレゼンテーションを行い、その後の質疑応答と交流をリード。'],
  },
  {
    role: 'キャプテン（グループリーダー）、イングリッシュキャンプ',
    org: '北区教育委員会',
    period: '2026年9月',
    place: '栃木県那須 · 2泊3日',
    tag: 'イングリッシュ・イマージョン',
    learners: '中学2年生（13〜14歳）',
    points: ['英語だけで過ごす宿泊キャンプでグループを率い、異文化交流をファシリテート。'],
  },
  {
    role: 'グローバルリーダー',
    period: '2025年4月〜2026年4月',
    place: 'Global Villageプログラム',
    tag: 'LbEグローバルリーダー・コミュニティ',
    learners: '日本の学校の生徒',
    points: ['日本の学校向けGlobal Villageプログラムに、留学生グローバルリーダーとして参加。'],
  },
  {
    role: 'アシスタント・ティーチャー（英語・数学）',
    org: 'バングラデシュ・ダッカ',
    period: '2019年2月〜2022年9月',
    place: '教室',
    tag: 'Oレベル',
    learners: 'Oレベルの生徒',
    points: ['英語と数学の授業をサポート。', 'カリキュラムの到達目標に沿った教材やワークシートを作成。'],
  },
  {
    role: '家庭教師（英語・数学）',
    org: 'バングラデシュ・ダッカ',
    period: '2018年〜2022年',
    place: 'マンツーマン',
    tag: '1〜5年生',
    learners: '小学1〜5年生',
    points: ['一人ひとりのレベルに合わせて授業を組み立て、保護者に進捗を報告。'],
  },
];

export const teaching = en.map((t, i) => ({ ...t, ...translations[i] }));
