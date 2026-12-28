// Prints the Module 3 chart guide (all chartGuide cards, in lesson order) as JSON.
const { DATA_STORY_MODULE_3: m } = await import('../../base44/shared/data-story-module-3-content.js');
const charts = [];
for (const lesson of m.lessons) for (const block of lesson.blocks) if (block.chartGuide) charts.push(...block.chartGuide.charts);
process.stdout.write(JSON.stringify(charts.map(({ src, alt, ...rest }) => rest)));
