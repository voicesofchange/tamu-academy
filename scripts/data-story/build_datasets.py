"""
Data That Tells a Story — dataset builder.

Reads the committed raw snapshot in scripts/data-story/raw/ (World Bank World
Development Indicators for the 54 African countries, retrieved 28 December 2026;
UN M49 sub-regions; Natural Earth shapes) and writes every course dataset:

  public/downloads/data-story/*.csv, *.xlsx, data-dictionary.csv
  public/media/data-story/data/*.json   (loaded on demand by the interactive demos)

Real values are never altered. The "messy" Module 2 file changes only the
formatting of real values (spaces, name spellings, missing-value markers, a
duplicated row) and says so. Synthetic teaching data are generated with a fixed
seed and are labelled synthetic in their file names, headers and dictionary.

Run:  python3 scripts/data-story/build_datasets.py   (needs openpyxl)
"""
import csv
import json
import math
import os
import random
from collections import defaultdict

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
RAW = os.path.join(ROOT, 'scripts', 'data-story', 'raw')
DL = os.path.join(ROOT, 'public', 'downloads', 'data-story')
DATA = os.path.join(ROOT, 'public', 'media', 'data-story', 'data')
os.makedirs(DL, exist_ok=True)
os.makedirs(DATA, exist_ok=True)

META = json.load(open(os.path.join(RAW, 'metadata.json')))
RETRIEVED = META['retrieved']
WB_NOTE = f'World Bank, World Development Indicators (CC BY 4.0), retrieved {RETRIEVED}'

COUNTRIES = {}
with open(os.path.join(RAW, 'countries.csv')) as f:
    for row in csv.DictReader(f):
        COUNTRIES[row['iso3']] = row
ISO = sorted(COUNTRIES)

VAL = defaultdict(dict)  # VAL[(iso, code)][year] = value
with open(os.path.join(RAW, 'wb_africa_panel_2000_2024.csv')) as f:
    for row in csv.DictReader(f):
        VAL[(row['iso3'], row['indicator_code'])][int(row['year'])] = float(row['value'])

# Short labels used across the course (codes are the World Bank's).
IND = {
    'EG.ELC.ACCS.ZS': ('electricity_access_pct', 'Access to electricity', '% of population'),
    'EG.ELC.ACCS.UR.ZS': ('electricity_access_urban_pct', 'Access to electricity, urban', '% of urban population'),
    'EG.ELC.ACCS.RU.ZS': ('electricity_access_rural_pct', 'Access to electricity, rural', '% of rural population'),
    'NY.GDP.PCAP.KD': ('gdp_per_capita_usd2015', 'GDP per capita', 'constant 2015 US$'),
    'NY.GDP.MKTP.KD.ZG': ('gdp_growth_pct', 'GDP growth', 'annual %'),
    'SP.DYN.LE00.IN': ('life_expectancy_years', 'Life expectancy at birth', 'years'),
    'SP.POP.TOTL': ('population', 'Population', 'people'),
    'SP.URB.TOTL.IN.ZS': ('urban_population_pct', 'Urban population', '% of total population'),
    'SL.UEM.1524.ZS': ('youth_unemployment_pct', 'Youth unemployment (ILO modelled estimate)', '% of labour force ages 15-24'),
    'SH.DYN.MORT': ('under5_mortality_per1000', 'Under-five mortality', 'per 1,000 live births'),
    'SN.ITK.DEFC.ZS': ('undernourishment_pct', 'Prevalence of undernourishment', '% of population'),
    'BX.TRF.PWKR.DT.GD.ZS': ('remittances_pct_gdp', 'Personal remittances received', '% of GDP'),
    'IT.NET.USER.ZS': ('internet_users_pct', 'Individuals using the Internet', '% of population'),
    'SL.TLF.CACT.FE.ZS': ('female_labour_participation_pct', 'Female labour force participation (ILO modelled estimate)', '% of female population ages 15+'),
    'SE.PRM.CMPT.ZS': ('primary_completion_pct', 'Primary completion rate', '% of relevant age group'),
}

DICTIONARY = []  # rows of the combined data dictionary


def describe(dataset, column, description, unit='', source=''):
    DICTIONARY.append([dataset, column, description, unit, source])


def v(iso, code, year):
    return VAL[(iso, code)].get(year)


def fmt(x, nd=2):
    if x is None:
        return ''
    if isinstance(x, float) and abs(x) >= 1e6:
        return str(int(round(x)))
    if not isinstance(x, float):
        return str(x)
    out = f'{x:.{nd}f}'
    # Drop trailing zeros only after a decimal point (never 610 -> 61).
    return out.rstrip('0').rstrip('.') if '.' in out else out


def write_csv(name, header, rows):
    path = os.path.join(DL, name)
    with open(path, 'w', newline='', encoding='utf-8') as f:
        w = csv.writer(f)
        w.writerow(header)
        w.writerows(rows)
    return path


def name_of(iso):
    return COUNTRIES[iso]['wb_name']


def sub(iso):
    return COUNTRIES[iso]['m49_subregion']


# ── D1. Module 1: a 2023 snapshot with every kind of variable ───────────────
D1 = 'm1-development-snapshot-2023.csv'
rows = []
for iso in ISO:
    rows.append([
        iso, name_of(iso), sub(iso), COUNTRIES[iso]['wb_income_group'],
        fmt(v(iso, 'SP.POP.TOTL', 2023), 0), fmt(v(iso, 'NY.GDP.PCAP.KD', 2023), 0),
        fmt(v(iso, 'EG.ELC.ACCS.ZS', 2023), 1), fmt(v(iso, 'SP.DYN.LE00.IN', 2023), 1),
        fmt(v(iso, 'SP.URB.TOTL.IN.ZS', 2023), 1),
    ])
write_csv(D1, ['iso3', 'country', 'un_m49_subregion', 'wb_income_group', 'population_2023',
               'gdp_per_capita_usd2015_2023', 'electricity_access_pct_2023', 'life_expectancy_years_2023',
               'urban_population_pct_2023'], rows)
for col, desc, unit, src in [
    ('iso3', 'ISO 3166-1 alpha-3 country code: a unique identifier (categorical, nominal).', '', 'World Bank'),
    ('country', 'Country name as published by the World Bank (categorical, nominal).', '', 'World Bank'),
    ('un_m49_subregion', 'UN M49 geographic sub-region (categorical, nominal).', '', 'UN Statistics Division, M49 standard'),
    ('wb_income_group', 'World Bank income group (categorical, ordinal: low < lower-middle < upper-middle < high).', '', 'World Bank'),
    ('population_2023', 'Total population, 2023 (numerical, discrete count).', 'people', WB_NOTE + ' (SP.POP.TOTL)'),
    ('gdp_per_capita_usd2015_2023', 'GDP per capita, 2023 (numerical, continuous). Blank = not published.', 'constant 2015 US$', WB_NOTE + ' (NY.GDP.PCAP.KD)'),
    ('electricity_access_pct_2023', 'Share of population with access to electricity, 2023 (numerical, continuous).', '% of population', WB_NOTE + ' (EG.ELC.ACCS.ZS)'),
    ('life_expectancy_years_2023', 'Life expectancy at birth, 2023 (numerical, continuous).', 'years', WB_NOTE + ' (SP.DYN.LE00.IN)'),
    ('urban_population_pct_2023', 'Urban population share, 2023 (numerical, continuous).', '% of total population', WB_NOTE + ' (SP.URB.TOTL.IN.ZS)'),
]:
    describe(D1, col, desc, unit, src)

# ── D2. Module 2: separate files to clean and merge ─────────────────────────
M2_ISO = ['BDI', 'CIV', 'COD', 'COG', 'ERI', 'ETH', 'GHA', 'KEN', 'MWI', 'NGA', 'RWA', 'SEN', 'SOM', 'SSD', 'TZA', 'UGA', 'ZMB', 'ZWE']
M2_YEARS = list(range(2015, 2024))
# Real names, then the spellings a second source might use (formatting only).
MESSY_NAMES = {'CIV': 'Cote d\'Ivoire', 'COD': 'DR Congo', 'COG': 'Congo (Brazzaville)', 'TZA': ' Tanzania', 'KEN': 'Kenya ', 'SSD': 'South Sudan', 'GHA': 'ghana'}
rows = []
for iso in M2_ISO:
    r = [MESSY_NAMES.get(iso, name_of(iso))]
    for y in M2_YEARS:
        x = v(iso, 'EG.ELC.ACCS.ZS', y)
        cell = fmt(x, 1)
        if iso == 'SOM' and y in (2015, 2016):
            cell = 'n/a'
        elif iso == 'ERI' and y == 2019:
            cell = '..'
        elif iso == 'RWA' and y == 2023:
            cell = f'{fmt(x, 1)}%'
        r.append(cell)
    rows.append(r)
    if iso == 'KEN':
        rows.append(list(r))  # a duplicated record
D2_MESSY = 'm2-electricity-access-wide-messy.csv'
write_csv(D2_MESSY, ['Country'] + [str(y) for y in M2_YEARS], rows)
describe(D2_MESSY, 'Country', 'Country name as typed by a second source: inconsistent spellings, spaces and capitals are deliberate (teaching copy).', '', 'Formatting introduced for teaching; values are real')
describe(D2_MESSY, '2015 … 2023', 'Access to electricity in each year (wide format). Contains deliberate problems to fix: a duplicated Kenya row, "n/a" and ".." missing-value markers, and one value written with a % sign. The numbers themselves are real.', '% of population', WB_NOTE + ' (EG.ELC.ACCS.ZS)')

D2_CODES = 'm2-country-codes.csv'
write_csv(D2_CODES, ['iso3', 'country'], [[iso, name_of(iso)] for iso in M2_ISO])
describe(D2_CODES, 'iso3', 'ISO 3166-1 alpha-3 code: the join key to use.', '', 'World Bank')
describe(D2_CODES, 'country', 'Official World Bank country name.', '', 'World Bank')

D2_REGIONS = 'm2-un-m49-subregions.csv'
write_csv(D2_REGIONS, ['iso3', 'un_m49_subregion'], [[iso, sub(iso)] for iso in ISO])
describe(D2_REGIONS, 'iso3', 'ISO 3166-1 alpha-3 code for all 54 African countries.', '', 'UN Statistics Division, M49 standard')
describe(D2_REGIONS, 'un_m49_subregion', 'UN M49 sub-region.', '', 'UN Statistics Division, M49 standard')

D2_GDP = 'm2-gdp-per-capita-2023.csv'
gdp_rows = [[iso, fmt(v(iso, 'NY.GDP.PCAP.KD', 2023), 0)] for iso in M2_ISO if v(iso, 'NY.GDP.PCAP.KD', 2023) is not None]
write_csv(D2_GDP, ['iso3', 'gdp_per_capita_usd2015_2023'], gdp_rows)
describe(D2_GDP, 'iso3', 'ISO 3166-1 alpha-3 code. Countries without a published 2023 value are absent, so an inner join drops them.', '', 'World Bank')
describe(D2_GDP, 'gdp_per_capita_usd2015_2023', 'GDP per capita, 2023.', 'constant 2015 US$', WB_NOTE + ' (NY.GDP.PCAP.KD)')
M2_GDP_MISSING = [iso for iso in M2_ISO if v(iso, 'NY.GDP.PCAP.KD', 2023) is None]

# Worked solution: tidy, long, merged on iso3 (left join from the code list).
D2_SOL = 'm2-solution-merged-long.csv'
rows = []
for iso in M2_ISO:
    for y in M2_YEARS:
        x = v(iso, 'EG.ELC.ACCS.ZS', y)
        if iso == 'SOM' and y in (2015, 2016):
            x = None
        if iso == 'ERI' and y == 2019:
            x = None
        rows.append([iso, name_of(iso), sub(iso), y, fmt(x, 1), fmt(v(iso, 'NY.GDP.PCAP.KD', 2023), 0)])
write_csv(D2_SOL, ['iso3', 'country', 'un_m49_subregion', 'year', 'electricity_access_pct', 'gdp_per_capita_usd2015_2023'], rows)
describe(D2_SOL, '(all columns)', 'Worked solution: duplicates removed, names matched to iso3, missing markers turned into blanks, % signs removed, reshaped from wide to long, then left-joined to sub-regions and 2023 GDP per capita. Blank = missing in the source file.', '', WB_NOTE + '; UN M49')

# ── D3. Module 3: long panel + a synthetic household survey ────────────────
D3_LONG = 'm3-indicators-long-2000-2024.csv'
M3_CODES = ['EG.ELC.ACCS.ZS', 'NY.GDP.PCAP.KD', 'SP.DYN.LE00.IN', 'SP.URB.TOTL.IN.ZS', 'SH.DYN.MORT', 'IT.NET.USER.ZS', 'SP.POP.TOTL']
rows = []
for iso in ISO:
    for code in M3_CODES:
        for y in range(2000, 2025):
            x = v(iso, code, y)
            if x is not None:
                rows.append([iso, name_of(iso), sub(iso), y, IND[code][0], fmt(x, 3 if abs(x) < 1e6 else 0)])
write_csv(D3_LONG, ['iso3', 'country', 'un_m49_subregion', 'year', 'indicator', 'value'], rows)
describe(D3_LONG, 'indicator', 'Indicator name (long format: one row per country, year and indicator). See the indicator list at the end of this dictionary.', '', WB_NOTE)
describe(D3_LONG, 'value', 'Indicator value. Rows are omitted when the World Bank publishes no value.', 'see indicator', WB_NOTE)

random.seed(2026)
D3_INC = 'm3-household-income-SYNTHETIC.csv'
areas = [('Lakeside', 9.6, 0.55), ('Highland', 9.9, 0.62), ('Coastal', 10.2, 0.75)]
rows = []
hid = 1
for area, mu, sigma in areas:
    for _ in range(700):
        size = max(1, min(10, int(round(random.gauss(4.6, 1.8)))))
        income = math.exp(random.gauss(mu, sigma))
        rows.append([f'H{hid:04d}', area, size, int(round(income / 10) * 10)])
        hid += 1
write_csv(D3_INC, ['household_id', 'area_SYNTHETIC', 'household_size', 'monthly_income_lcu_SYNTHETIC'], rows)
describe(D3_INC, '(all columns)', 'SYNTHETIC teaching data: 2,100 invented households in three invented areas, generated from log-normal distributions with a fixed seed. Not official statistics and not about any real place.', 'local currency units (LCU)', 'Generated for this course')

# ── D4. Module 4: youth unemployment in East Africa ─────────────────────────
D4 = 'm4-youth-unemployment-east-africa-2014-2024.csv'
EA = ['ETH', 'KEN', 'RWA', 'TZA', 'UGA']
rows = []
for iso in EA:
    for y in range(2014, 2025):
        x = v(iso, 'SL.UEM.1524.ZS', y)
        rows.append([iso, name_of(iso), y, fmt(x, 2)])
write_csv(D4, ['iso3', 'country', 'year', 'youth_unemployment_pct'], rows)
describe(D4, 'youth_unemployment_pct', 'Unemployment among people aged 15-24, as a share of the labour force aged 15-24 (ILO modelled estimate). Modelled estimates are revised; compare them with care.', '% of labour force ages 15-24', WB_NOTE + ' (SL.UEM.1524.ZS)')

# ── D5. Module 5: electricity access and population, all countries ─────────
D5 = 'm5-electricity-access-africa-2000-2024.csv'
rows = []
for iso in ISO:
    for y in range(2000, 2025):
        rows.append([iso, name_of(iso), sub(iso), y,
                     fmt(v(iso, 'EG.ELC.ACCS.ZS', y), 1), fmt(v(iso, 'EG.ELC.ACCS.UR.ZS', y), 1),
                     fmt(v(iso, 'EG.ELC.ACCS.RU.ZS', y), 1), fmt(v(iso, 'SP.POP.TOTL', y), 0)])
write_csv(D5, ['iso3', 'country', 'un_m49_subregion', 'year', 'electricity_access_pct', 'electricity_access_urban_pct', 'electricity_access_rural_pct', 'population'], rows)
describe(D5, 'electricity_access_pct', 'Access to electricity (total). Blank = no published value for that year.', '% of population', WB_NOTE + ' (EG.ELC.ACCS.ZS)')
describe(D5, 'electricity_access_urban_pct / _rural_pct', 'Access to electricity in urban and rural areas.', '% of urban / rural population', WB_NOTE + ' (EG.ELC.ACCS.UR.ZS, EG.ELC.ACCS.RU.ZS)')
describe(D5, 'population', 'Total population, used to compute people without access (population x (100 - access) / 100).', 'people', WB_NOTE + ' (SP.POP.TOTL)')

# ── D6. Module 6: capstone starter panel (all indicators) ──────────────────
D6 = 'm6-capstone-starter-panel-2000-2024.csv'
rows = []
for iso in ISO:
    for code, (col, label, unit) in IND.items():
        for y in range(2000, 2025):
            x = v(iso, code, y)
            if x is not None:
                rows.append([iso, name_of(iso), sub(iso), COUNTRIES[iso]['wb_income_group'], y, code, col, fmt(x, 3 if abs(x) < 1e6 else 0)])
write_csv(D6, ['iso3', 'country', 'un_m49_subregion', 'wb_income_group', 'year', 'wb_indicator_code', 'indicator', 'value'], rows)
describe(D6, '(all columns)', 'Long panel of 15 World Development Indicators for the 54 African countries, 2000-2024, for the capstone. Rows exist only where a value is published. Check each indicator definition before use.', 'see indicator', WB_NOTE)

# Indicator list in the dictionary.
for code, (col, label, unit) in IND.items():
    describe('indicators', col, f'{label} (World Bank code {code}).', unit, WB_NOTE)

with open(os.path.join(DL, 'data-dictionary.csv'), 'w', newline='', encoding='utf-8') as f:
    w = csv.writer(f)
    w.writerow(['dataset', 'column', 'description', 'unit', 'source'])
    w.writerows(DICTIONARY)

# ── JSON for the interactive demos ──────────────────────────────────────────
DASH_CODES = ['EG.ELC.ACCS.ZS', 'NY.GDP.PCAP.KD', 'SP.DYN.LE00.IN', 'IT.NET.USER.ZS', 'SH.DYN.MORT', 'SL.UEM.1524.ZS', 'SP.URB.TOTL.IN.ZS']
dash = {
    'source': WB_NOTE,
    'regions': sorted({sub(i) for i in ISO}),
    'countries': [{'iso3': i, 'name': name_of(i), 'region': sub(i)} for i in ISO],
    'indicators': [{'code': c, 'label': IND[c][1], 'unit': IND[c][2], 'higherIsBetter': c not in ('SH.DYN.MORT', 'SL.UEM.1524.ZS')} for c in DASH_CODES],
    'years': list(range(2000, 2025)),
    'values': {i: {c: [None if v(i, c, y) is None else round(v(i, c, y), 2) for y in range(2000, 2025)] for c in DASH_CODES} for i in ISO},
    'population': {i: [None if v(i, 'SP.POP.TOTL', y) is None else int(v(i, 'SP.POP.TOTL', y)) for y in range(2000, 2025)] for i in ISO},
}
json.dump(dash, open(os.path.join(DATA, 'dashboard.json'), 'w'), separators=(',', ':'))
shapes = json.load(open(os.path.join(RAW, 'africa-equal-earth.json')))
json.dump(shapes, open(os.path.join(DATA, 'africa-equal-earth.json'), 'w'), separators=(',', ':'))

# Summary for the content files and tests.
summary = {
    'retrieved': RETRIEVED,
    'm2_gdp_missing_2023': M2_GDP_MISSING,
    'kenya_electricity': {y: round(v('KEN', 'EG.ELC.ACCS.ZS', y), 1) for y in range(2000, 2025) if v('KEN', 'EG.ELC.ACCS.ZS', y) is not None},
}
json.dump(summary, open(os.path.join(RAW, 'build-summary.json'), 'w'), indent=1)
print('datasets written to', DL)
print('m2 GDP missing for', M2_GDP_MISSING)
