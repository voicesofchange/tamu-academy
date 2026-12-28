// Inventory of existing content and media per module (for the enhancement matrix).
const B=new URL('../../base44/shared/', import.meta.url).pathname;
const get=async(f,k)=>(await import(B+f))[k];
const courses = {
  'understanding-african-economies-and-the-global-system': (await get('economics-curriculum.js','ECONOMICS_MODULE_CONTENT'))['understanding-african-economies-and-the-global-system'],
  'building-wealth-together': (await get('building-wealth-together-curriculum.js','WEALTH_MODULE_CONTENT'))['building-wealth-together'],
  'sauti-za-soko': {...await get('sauti-za-soko-curriculum.js','SOKO_CORE_MODULES'), ...await get('sauti-za-soko-curriculum-advanced.js','SOKO_ADVANCED_MODULES'), ...await get('sauti-za-soko-curriculum-advanced.js','SOKO_FACILITATOR_MODULE')},
  'waiyaki-wa-hinga': await get('waiyaki-curriculum.js','WAIYAKI_MODULES'),
};
const mh = await import(B+'mental-health-curriculum.js');
courses['mental-health-community-and-culture'] = Object.fromEntries([1,2,3,4,5,6,7].map(n=>[`module-${n}`, mh[`MENTAL_HEALTH_MODULE_${n}_LESSON`]]));
const T = (await get('course-template-curriculum.js','TEMPLATE_CURRICULUM'));
for (const s of ['diaspora-remittance-economy','government-analytics','energy-green-growth-sustainable-development','power-policy-and-the-public-good','ubuntu-and-the-public-good']) courses[s]=T[s];
const stats = (o) => { const c={words:0,media:0,chart:0,diagram:0,table:0,figure:0,lab:0,lessons:0,q:0};
  const walk=(v,k)=>{ if(typeof v==='string'){c.words+=v.split(/\s+/).length; if(/youtube|vimeo|\.mp4|embed/i.test(v)&&/^https?:/.test(v)) c.media++; return;}
    if(Array.isArray(v)){ if(k==='lessons') c.lessons+=v.length; if(k==='questions') c.q+=v.length; v.forEach(x=>walk(x)); return;}
    if(v&&typeof v==='object'){ for(const [kk,vv] of Object.entries(v)){ if(kk==='chart'||kk==='bars') c.chart++; if(kk==='diagram') c.diagram++; if(kk==='table') c.table++; if(kk==='figure') c.figure++; if(['lab','calculator','interactiveScenario','portfolio'].includes(kk)) c.lab++; walk(vv,kk);} } };
  walk(o); return c; };
const out={}; for (const [slug, mods] of Object.entries(courses)) for (const [r, m] of Object.entries(mods||{})) { const s=stats(m); out[`${slug}--${r}`]={words:s.words, externalVideos:s.media, charts:s.chart, diagrams:s.diagram, tables:s.table, interactive:s.lab}; }
(await import('fs')).writeFileSync('/home/user/tamu-academy/scripts/media/inventory.json', JSON.stringify(out,null,1));
