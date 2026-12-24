// Page text that is not CV data: section titles, buttons and the few jokes.
// The jokes are all in `notes` — delete any you don't like.
// `alt` is the section name in the *other* language (shown on the red tab).
// `ui` is the academic portfolio; `teacher` below overrides what differs on /sensei/.
const academic = {
  en: {
    meta: {
      title: 'Zarin Tasnim · Education, global development & digital business',
      description:
        'Zarin Tasnim – Digital Business & Innovation student at Tokyo International University, educator and undergraduate researcher. Education, global development and international business.',
    },
    sections: [
      { id: 'about', label: 'About', alt: 'はじめに' },
      { id: 'news', label: 'News', alt: '連絡帳' },
      { id: 'research', label: 'Research', alt: '研究' },
      { id: 'teaching', label: 'Teaching', alt: '授業' },
      { id: 'grades', label: 'Report card', alt: '成績表' },
      { id: 'languages', label: 'Languages', alt: '言語' },
      { id: 'awards', label: 'Awards', alt: '花丸' },
      { id: 'contact', label: 'Office hours', alt: '連絡先' },
    ],
    altLang: 'ja',
    nav: {
      menu: 'Menu',
      close: 'Close',
      contents: 'Contents',
      language: 'Language',
      portfolio: 'Portfolio',
      academic: 'Academic',
      teacher: 'Teacher',
      backToTop: 'back to top',
    },
    hero: {
      hello: 'Hello!',
      helloAlt: 'はじめまして',
      helloAltLang: 'ja',
      classOf: 'Class of',
      email: 'Email me',
      teaching: 'See my teaching',
      interests: 'Interested in',
    },
    news: {
      title: 'Notice board',
      lead: 'Recent happenings, newest first.',
    },
    research: {
      title: 'Research',
      lead: 'Undergraduate research in database and big data analytics.',
      methods: 'Relevant coursework',
      topic: 'Topic',
      target: 'Aiming for',
    },
    teaching: {
      title: 'Teaching & cross-cultural education',
      lead: 'Over five years of classrooms in Japan and Bangladesh — from nursery to university.',
      gridTitle: 'Who I have taught',
      gridHint: 'Each row is a role; filled squares are the school stages it covered.',
      learners: 'Learners',
      yes: 'yes',
      no: 'no',
    },
    grades: {
      title: 'Report card',
      lead: 'B.Sc. Digital Business & Innovation, plus the school years before it.',
      cumulative: 'Cumulative GPA',
      best: 'Semester GPA',
      scholarships: 'Scholarships',
      grade: 'Grade',
      noGrade: 'No grade listed',
      perfect: 'Perfect score',
    },
    languages: {
      title: 'Languages & skills',
      lead: 'Five languages, one classroom voice.',
      english: 'English by skill (CEFR)',
      digital: 'Digital skills',
    },
    awards: {
      title: 'Awards',
      lead: 'Hanamaru (花丸) is the flower circle Japanese teachers draw on excellent work.',
      beyond: 'Beyond the classroom',
    },
    contact: {
      title: 'Office hours',
      lead: 'Always happy to talk about education, global development, digital business — or graduate programmes that bring them together.',
      email: 'Email',
      location: 'Based in',
      references: 'References available on request.',
      updated: 'Last updated',
      top: 'Back to the first page ↑',
    },
    notes: {
      photo: 'has taught ages 1 to 18 — the 1-year-olds ask the hardest questions',
      research: 'fingers crossed',
      languages: 'Teacher’s comment: talks a lot — in five languages.',
      dismissed: 'Class dismissed. Please push in your chairs.',
    },
    board: {
      toChalk: 'Chalkboard mode',
      toNotebook: 'Notebook mode',
    },
  },

  ja: {
    meta: {
      title: 'ザリン・タスニム · 教育・国際開発・デジタルビジネス',
      description:
        'ザリン・タスニム – 東京国際大学デジタルビジネス＆イノベーション専攻。教育者・学部生リサーチアシスタント。教育・国際開発・国際ビジネスに関心があります。',
    },
    sections: [
      { id: 'about', label: 'はじめに', alt: 'About' },
      { id: 'news', label: '連絡帳', alt: 'News' },
      { id: 'research', label: '研究', alt: 'Research' },
      { id: 'teaching', label: '授業', alt: 'Teaching' },
      { id: 'grades', label: '成績表', alt: 'Report card' },
      { id: 'languages', label: '言語', alt: 'Languages' },
      { id: 'awards', label: '花丸', alt: 'Awards' },
      { id: 'contact', label: '連絡先', alt: 'Office hours' },
    ],
    altLang: 'en',
    nav: {
      menu: 'メニュー',
      close: '閉じる',
      contents: '目次',
      language: '言語',
      portfolio: 'ポートフォリオ',
      academic: '進学',
      teacher: '教員',
      backToTop: 'トップへ戻る',
    },
    hero: {
      hello: 'はじめまして！',
      helloAlt: 'Hello!',
      helloAltLang: 'en',
      classOf: '卒業予定',
      email: 'メールする',
      teaching: '授業の経験を見る',
      interests: '関心分野',
    },
    news: {
      title: '連絡帳',
      lead: '最近のできごと（新しい順）。',
    },
    research: {
      title: '研究',
      lead: 'データベースとビッグデータ分析の学部生研究。',
      methods: '関連する授業',
      topic: 'テーマ',
      target: '目標',
    },
    teaching: {
      title: '授業と異文化教育',
      lead: '日本とバングラデシュで5年以上 — ナーサリーから大学まで。',
      gridTitle: '教えてきた学年',
      gridHint: '各行がひとつの役割、塗られたマスがその役割で担当した学校段階です。',
      learners: '対象',
      yes: 'あり',
      no: 'なし',
    },
    grades: {
      title: '成績表',
      lead: 'デジタルビジネス＆イノベーション学士課程と、それ以前の学校での成績。',
      cumulative: '累積GPA',
      best: '学期GPA',
      scholarships: '奨学金',
      grade: '評価',
      noGrade: '評価の記載なし',
      perfect: '満点',
    },
    languages: {
      title: '言語とスキル',
      lead: '5つの言語、ひとつの教室。',
      english: '英語の技能別レベル（CEFR）',
      digital: 'デジタルスキル',
    },
    awards: {
      title: '受賞歴',
      lead: '花丸は、先生がよくできた答案に描く花の形の丸です。',
      beyond: '教室の外での活動',
    },
    contact: {
      title: 'オフィスアワー',
      lead: '教育、国際開発、デジタルビジネス — そしてそれらをつなぐ大学院のプログラムについて、いつでもお気軽にどうぞ。',
      email: 'メール',
      location: '拠点：',
      references: '推薦者の連絡先はご要望に応じてお知らせします。',
      updated: '最終更新',
      top: '最初のページへ ↑',
    },
    notes: {
      photo: '1歳から18歳まで教えてきました — いちばん難しい質問をするのは1歳児です',
      research: '祈願中',
      languages: '先生からのひとこと：おしゃべりです — 5か国語で。',
      dismissed: '起立、礼！ 椅子は机の下にしまってね。',
    },
    board: {
      toChalk: '黒板モード',
      toNotebook: 'ノートモード',
    },
  },
};

const teacher = {
  en: {
    meta: {
      title: 'Zarin Tasnim · English teacher & ALT candidate in Japan',
      description:
        'Zarin Tasnim – over five years of teaching and tutoring in Japan and Bangladesh. TOEIC 880, IELTS Speaking 7.0. Seeking a full-time ALT position from 2027.',
    },
    sections: [
      { id: 'about', label: 'About', alt: 'はじめに' },
      { id: 'news', label: 'News', alt: '連絡帳' },
      { id: 'teaching', label: 'Teaching', alt: '授業' },
      { id: 'skills', label: 'Skills', alt: '特技' },
      { id: 'grades', label: 'Report card', alt: '成績表' },
      { id: 'languages', label: 'Languages', alt: '言語' },
      { id: 'awards', label: 'Awards', alt: '花丸' },
      { id: 'contact', label: 'Office hours', alt: '連絡先' },
    ],
    teaching: { lead: 'Over five years of teaching, tutoring and mentoring in Japan and Bangladesh — from nursery to O-Level.' },
    skills: { title: 'Classroom skills', lead: 'What I bring to a school, and when I can start.', availability: 'Availability' },
    grades: { lead: 'English test scores, my degree and the school years before it.' },
    contact: { lead: 'Happy to talk with schools, boards of education and dispatch companies about ALT and teaching positions.' },
  },
  ja: {
    meta: {
      title: 'ザリン・タスニム · 英語指導・ALT志望',
      description:
        'ザリン・タスニム – 日本とバングラデシュで5年以上の指導経験。TOEIC 880、IELTSスピーキング7.0。2027年からのフルタイムALT職を希望しています。',
    },
    sections: [
      { id: 'about', label: 'はじめに', alt: 'About' },
      { id: 'news', label: '連絡帳', alt: 'News' },
      { id: 'teaching', label: '授業', alt: 'Teaching' },
      { id: 'skills', label: '特技', alt: 'Skills' },
      { id: 'grades', label: '成績表', alt: 'Report card' },
      { id: 'languages', label: '言語', alt: 'Languages' },
      { id: 'awards', label: '花丸', alt: 'Awards' },
      { id: 'contact', label: '連絡先', alt: 'Office hours' },
    ],
    teaching: { lead: '日本とバングラデシュで5年以上の教育・指導・メンタリング経験 — ナーサリーからOレベルまで。' },
    skills: { title: '指導スキル', lead: '学校で活かせる力と、勤務を始められる時期。', availability: '勤務可能時期' },
    grades: { lead: '英語の試験スコア、大学の学位と、それ以前の学校での成績。' },
    contact: { lead: 'ALT・教員のお仕事について、学校、教育委員会、派遣会社の皆さまからのご連絡をお待ちしています。' },
  },
};

// Override one level deep: each top-level block is merged key by key.
const merge = (base, extra) => {
  const out = { ...base };
  for (const [key, value] of Object.entries(extra)) {
    out[key] = Array.isArray(value) ? value : { ...base[key], ...value };
  }
  return out;
};

// ui[portfolio][language]
export const ui = {
  academic,
  teacher: { en: merge(academic.en, teacher.en), ja: merge(academic.ja, teacher.ja) },
};
