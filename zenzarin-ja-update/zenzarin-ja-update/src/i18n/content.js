// Bundles the CV data for each language. English in src/data/, Japanese in src/data/ja/.
import { profile } from '../data/profile.js';
import { news } from '../data/news.js';
import { research, methods } from '../data/research.js';
import { stages, teaching } from '../data/teaching.js';
import { degree, schools } from '../data/education.js';
import { languages, englishCefr, digitalSkills } from '../data/languages.js';
import { awards, beyond } from '../data/awards.js';

import { profile as profileJa } from '../data/ja/profile.js';
import { news as newsJa } from '../data/ja/news.js';
import { research as researchJa, methods as methodsJa } from '../data/ja/research.js';
import { stages as stagesJa, teaching as teachingJa } from '../data/ja/teaching.js';
import { degree as degreeJa, schools as schoolsJa } from '../data/ja/education.js';
import {
  languages as languagesJa,
  englishCefr as englishCefrJa,
  digitalSkills as digitalSkillsJa,
} from '../data/ja/languages.js';
import { awards as awardsJa, beyond as beyondJa } from '../data/ja/awards.js';

export const content = {
  en: {
    profile, news, research, methods, stages, teaching, degree, schools,
    languages, englishCefr, digitalSkills, awards, beyond,
  },
  ja: {
    profile: profileJa,
    news: newsJa,
    research: researchJa,
    methods: methodsJa,
    stages: stagesJa,
    teaching: teachingJa,
    degree: degreeJa,
    schools: schoolsJa,
    languages: languagesJa,
    englishCefr: englishCefrJa,
    digitalSkills: digitalSkillsJa,
    awards: awardsJa,
    beyond: beyondJa,
  },
};
