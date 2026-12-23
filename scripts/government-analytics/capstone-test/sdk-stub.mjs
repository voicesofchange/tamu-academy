// In-memory stand-in for the Base44 SDK used by the capstone functions.
export const db = { TemplateCapstoneSubmission: [], ModuleProgress: [], CourseEnrollment: [], User: [], CourseCertificate: [], QuizAttempt: [], TranslationCache: [] };
export const session = { user: null };
let nextId = 1;
const match = (row, query) => Object.entries(query || {}).every(([k, v]) => {
  if (v && typeof v === 'object' && !Array.isArray(v)) {
    if ('$in' in v) return v.$in.includes(row[k]);
    if ('$gte' in v) return row[k] >= v.$gte;
    if ('$lt' in v) return row[k] < v.$lt;
    return false;
  }
  return row[k] === v;
});
const entity = (name) => ({
  filter: async (query) => db[name].filter((row) => match(row, query)).map((row) => ({ ...row })),
  list: async () => db[name].map((row) => ({ ...row })),
  create: async (data) => { const row = { id: `${name}-${nextId++}`, created_date: new Date().toISOString(), ...data }; db[name].push(row); return { ...row }; },
  update: async (id, data) => { const row = db[name].find((r) => r.id === id); Object.assign(row, data); return { ...row }; },
  delete: async (id) => { const i = db[name].findIndex((r) => r.id === id); if (i >= 0) db[name].splice(i, 1); return {}; },
  bulkCreate: async (rows) => rows.map((r) => { const row = { id: `${name}-${nextId++}`, ...r }; db[name].push(row); return row; }),
  bulkUpdate: async () => [],
  deleteMany: async () => {},
});
const entities = new Proxy({}, { get: (_, name) => { if (!db[name]) db[name] = []; return entity(name); } });
export function createClientFromRequest() {
  return {
    auth: { me: async () => { if (!session.user) throw new Error('401'); return session.user; } },
    entities,
    asServiceRole: { entities, integrations: { Core: { InvokeLLM: async () => '{}' } } },
  };
}
export class jsPDF {}
