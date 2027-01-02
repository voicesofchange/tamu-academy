// Dumps Dunia Yetu's learner-facing content (no answer keys) to JSON for the
// download builder: node scripts/dunia-yetu/dump_content.mjs > /tmp/dy.json
import { DUNIA_YETU_CURRICULUM } from '../../base44/shared/dunia-yetu-curriculum.js';
import { DUNIA_YETU_SOURCE_LIST } from '../../base44/shared/dunia-yetu-sources.js';
import { DUNIA_YETU_CAPSTONE } from '../../base44/shared/dunia-yetu-capstone.js';
import { DUNIA_YETU_COURSE } from '../../src/lib/dunia-yetu-tracks.js';

const modules = Object.entries(DUNIA_YETU_CURRICULUM).map(([route, m]) => ({
  route,
  title: m.title,
  estimatedTime: m.estimatedTime,
  goals: m.goals,
  reflection: m.reflection,
  keyTerms: m.keyTerms || [],
  activity: { intro: m.activity?.intro, steps: m.activity?.steps || [] },
  lessons: m.lessons.map((l) => ({
    title: l.title,
    estimatedTime: l.estimatedTime,
    objectives: l.objectives,
    takeaway: l.takeaway,
    summary: (l.blocks.find((b) => b.heading === 'In summary') || {}).list || [],
    reflection: ((l.blocks.find((b) => b.callout && b.callout.label === 'Community reflection') || {}).callout || {}).text || '',
    definitions: l.blocks.filter((b) => b.definitions).flatMap((b) => b.definitions),
    prompts: (l.questions || []).map((q) => q.prompt),
  })),
}));
process.stdout.write(JSON.stringify({ course: DUNIA_YETU_COURSE, modules, sources: DUNIA_YETU_SOURCE_LIST, capstone: DUNIA_YETU_CAPSTONE }, null, 1));
