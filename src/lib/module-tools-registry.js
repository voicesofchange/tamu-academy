/**
 * Interactive tools offered on module pages, under the module video
 * (ModuleExplorer). Each opens on request and loads its code only then.
 * A tool restates its module's method and examples; see
 * src/lib/module-tools-math.js and docs/multimedia/enhancement-matrix.md.
 */
export const MODULE_TOOLS = {
  'understanding-african-economies-and-the-global-system': {
    'module-2': [{ tool: 'dashboard', text: 'economies', defaultIndicator: 'NY.GDP.PCAP.KD' }],
    'module-3': [{ tool: 'inflation' }],
    'module-4': [{ tool: 'exchange' }],
    'module-5': [{ tool: 'dashboard', text: 'development', defaultIndicator: 'SP.DYN.LE00.IN' }],
  },
  'building-wealth-together': {
    'module-1': [{ tool: 'rosca' }],
    'module-2': [{ tool: 'runway' }],
    'module-5': [{ tool: 'breakEven' }],
  },
  'sauti-za-soko': {
    'module-3': [{ tool: 'sokoPrice' }],
    'module-4': [{ tool: 'seasons' }],
  },
  'waiyaki-wa-hinga': {
    'module-2': [{ tool: 'waiyakiMap' }],
    'module-3': [{ tool: 'timeline' }, { tool: 'waiyakiMap' }],
    'module-4': [{ tool: 'waiyakiMap' }],
  },
  'mental-health-community-and-culture': {
    'module-5': [{ tool: 'carePathway' }],
  },
  'diaspora-remittance-economy': {
    'module-2': [{ tool: 'remittance' }],
  },
  'government-analytics': {
    'module-6': [{ tool: 'did' }],
  },
  'power-policy-and-the-public-good': {
    'module-3': [{ tool: 'matrix' }],
  },
  'energy-green-growth-sustainable-development': {
    'module-2': [{ tool: 'tariff' }],
    'module-5': [{ tool: 'dashboard', text: 'access', defaultIndicator: 'EG.ELC.ACCS.ZS' }],
  },
};

export function toolsFor(courseSlug, moduleRoute) {
  return (MODULE_TOOLS[courseSlug] && MODULE_TOOLS[courseSlug][moduleRoute]) || [];
}
