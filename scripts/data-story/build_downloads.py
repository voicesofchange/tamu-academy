"""Data That Tells a Story — builds the non-CSV downloads.

Writes into public/downloads/data-story/:
  chart-selection-reference-guide.txt   (from the Module 3 chart guide)
  data-cleaning-checklist.txt, visualization-design-checklist.txt
  dashboard-planning-template.txt, infographic-planning-template.txt
  capstone-template.txt, capstone-rubric.txt
  m2-merge-practice.xlsx                (Module 2 files on sheets + hidden solution)
  m5-electricity-access-workbook.xlsx   (Excel table, drop-down, line chart, solution)
  africa-outline-map.pdf                (Equal Earth outline with ISO3 labels)
  capstone-model-example.zip            (model report, data extract, 3 charts, infographic)

Run after build_datasets.py:
  python scripts/data-story/build_downloads.py
Needs openpyxl and matplotlib. Fonts: DS_FONTS (DM Sans), optional.
"""
import csv
import io
import json
import os
import re
import statistics
import subprocess
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'public' / 'downloads' / 'data-story'
RAW = ROOT / 'scripts' / 'data-story' / 'raw'
RETRIEVED = '28 December 2026'
WDI = 'World Bank, World Development Indicators (CC BY 4.0), retrieved 28 December 2026'
COURSE = 'Data That Tells a Story: From Numbers to Meaningful Insights (Tamu Academy)'


def write_text(name, body):
    text = body.strip('\n') + '\n'
    (OUT / name).write_text(text, encoding='utf-8', newline='\n')


def read_csv(name):
    with open(OUT / name, encoding='utf-8') as fh:
        return list(csv.DictReader(fh))


def num(value):
    try:
        return float(value)
    except (TypeError, ValueError):
        return None


# ── Text guides and templates ──────────────────────────────────────────────

def chart_guide():
    charts = json.loads(subprocess.check_output(['node', str(ROOT / 'scripts/data-story/dump_chart_guide.mjs')], cwd=ROOT))
    families = [
        ('COMPARING CATEGORIES', ['Bar chart', 'Column chart']),
        ('CHANGE OVER TIME', ['Line chart', 'Area chart']),
        ('RELATIONSHIPS', ['Scatter plot', 'Connected scatter plot', 'Binscatter plot']),
        ('DISTRIBUTIONS', ['Histogram', 'Box and whisker plot', 'Violin plot', 'Beeswarm plot']),
        ('PARTS OF A WHOLE', ['Pie chart', 'Donut chart', 'Treemap', 'Stacked bar chart']),
        ('FLOWS AND CONNECTIONS', ['Sankey diagram', 'Chord diagram']),
        ('GEOGRAPHY AND PATTERNS', ['Choropleth map', 'Heatmap']),
    ]
    by_name = {c['name']: c for c in charts}
    named = sum((names for _, names in families), [])
    assert sorted(named) == sorted(by_name), 'chart families must cover every chart in the guide'
    labels = [('represents', 'What it shows'), ('whenToUse', 'When to use it'), ('dataNeeded', 'Data it needs'),
              ('strengths', 'Strengths'), ('limitations', 'Limitations'), ('mistake', 'A frequent mistake'),
              ('example', 'Development example')]
    lines = [
        'CHART SELECTION REFERENCE GUIDE',
        COURSE,
        '',
        'Start with the question, not the chart. Ask: am I comparing categories, showing change over time,',
        'showing a distribution, a relationship, parts of a whole, geography or a flow? Then pick from that family.',
        '',
        'QUICK CHOOSER',
        '  Compare a few categories ............ bar chart (long names) or column chart (few, short names)',
        '  Show a trend over time .............. line chart; area chart for one total or a composition',
        '  Relate two numeric variables ........ scatter plot; binscatter for very many points;',
        '                                        connected scatter to show two variables moving over time',
        '  Show how values are spread .......... histogram; box plot, violin or beeswarm to compare groups',
        '  Show parts of a whole ............... stacked bar or treemap; pie or donut only for 2-5 parts',
        '  Show flows between stages or places . Sankey diagram (one direction) or chord diagram (two-way)',
        '  Show values by place ................ choropleth map (rates, not counts)',
        '  Show a grid of values ............... heatmap (e.g. countries by years)',
        '',
        'Examples in the course use World Bank World Development Indicators unless marked SYNTHETIC.',
    ]
    n = 0
    for family, names in families:
        lines += ['', '=' * 78, family, '=' * 78]
        for name in names:
            n += 1
            card = by_name[name]
            lines += ['', f'{n}. {name.upper()}']
            for key, label in labels:
                if card.get(key):
                    lines.append(f'   {label}: {card[key]}')
    lines += ['', '-' * 78, 'Independently developed by Tamu Academy. Not affiliated with or endorsed by the World Bank.']
    write_text('chart-selection-reference-guide.txt', '\n'.join(lines))


CLEANING = f"""
DATA CLEANING CHECKLIST
{COURSE}

Work on a copy. Keep the original file unchanged and record every step you take.

BEFORE YOU START
[ ] I know who published the data, the indicator definitions, units and years.
[ ] I have saved the source link, the licence and the date I downloaded the file.
[ ] I have kept an untouched copy of the original file.

STRUCTURE
[ ] One row per observation and one column per variable (long format for analysis).
[ ] Column names are short, unique and without spaces (e.g. electricity_access_pct).
[ ] Each country, district or household has a unique identifier (e.g. an ISO3 code).
[ ] Wide tables (one column per year) have been reshaped to long (country, year, value).

VALUES
[ ] Numbers are stored as numbers: no "%", thousands separators or text such as "n/a".
[ ] Missing values are blank (or one agreed code), never zero.
    Codes seen in real files: "..", "n/a", "NA", "-", "na", "#N/A", "" (blank).
[ ] Units are consistent (all percentages, all US dollars of the same year, all thousands...).
[ ] Dates and years use one format.
[ ] Category labels are spelled one way (e.g. "Cote d'Ivoire" vs "Côte d'Ivoire").

DUPLICATES AND OUTLIERS
[ ] Duplicate rows have been found and removed (and the removal recorded).
[ ] Extreme or surprising values have been checked against the source, not deleted.
[ ] Breaks in a series (e.g. a sudden fall and recovery) are flagged and explained.

JOINS
[ ] Tables are joined on a unique identifier, not on names.
[ ] I chose the join deliberately (inner, left, right or full) and know which rows it drops.
[ ] I counted rows before and after the join and explained any difference.
[ ] Rows with blanks after the join are listed and explained.

CHECKS
[ ] Counts, minimum, maximum, mean and median look plausible.
[ ] A few values have been checked by hand against the original source.
[ ] The data dictionary lists every variable, its definition, unit, source and year range.
[ ] The cleaning log lists every step, so someone else could repeat it.
"""

DESIGN = f"""
VISUALIZATION DESIGN CHECKLIST
{COURSE}

MESSAGE
[ ] I can say the main message in one sentence.
[ ] The chart type fits the question (comparison, change, distribution, relationship,
    part of a whole, geography or flow).

TITLE, LABELS AND SOURCE
[ ] The title states the insight, not only the topic.
[ ] A subtitle gives the indicator, unit, place and years.
[ ] Axes are labelled with units (%, US$, people, years).
[ ] Data are labelled directly where possible, instead of a separate legend.
[ ] A source note names the publisher, indicator code and retrieval date.
[ ] Notes explain missing data, estimates, breaks in a series and any synthetic data.

SCALES
[ ] Bar and column charts start at zero.
[ ] Any axis that does not start at zero (line charts) is clearly marked.
[ ] Dual axes are avoided, or justified and clearly labelled.
[ ] Percentages and percentage points are not confused.
[ ] Charts that will be compared use the same scale.

COLOUR AND ACCESSIBILITY
[ ] Colour is used with purpose: one highlight colour, grey for context.
[ ] The chart still works for colour-blind readers and in black and white.
[ ] Text and lines have enough contrast with the background.
[ ] Text is large enough to read on a phone.
[ ] Alternative text describes the chart's message and key values.

CLUTTER
[ ] Heavy gridlines, borders, 3D effects, shadows and decoration have been removed.
[ ] Numbers are rounded sensibly (usually to 1 decimal place or fewer).
[ ] Small multiples are used instead of one crowded chart where many series compete.

INTEGRITY
[ ] Uncertainty is shown or described where it matters (margins of error, ranges).
[ ] Missing data are shown as missing, not as zero.
[ ] The chart does not imply causation that the data cannot support.
[ ] People and places are described with respect, without stereotypes.
"""

DASHBOARD = f"""
DASHBOARD PLANNING TEMPLATE
{COURSE}

1. AUDIENCE AND PURPOSE
   Who will use the dashboard? ............................................
   What decisions will it support? ........................................
   Exploratory (users look for their own answers) or explanatory (it shows one answer)? ........
   How often will it be updated? ..........................................

2. QUESTIONS THE DASHBOARD MUST ANSWER (three to five)
   a) .......................................................................
   b) .......................................................................
   c) .......................................................................

3. INDICATORS
   | Indicator | Definition and unit | Source and code | Years | Higher is better? |
   |-----------|---------------------|-----------------|-------|-------------------|
   |           |                     |                 |       |                   |
   |           |                     |                 |       |                   |

4. LAYOUT (sketch it; most important view at the top left)
   Headline numbers (KPIs): ................................................
   Main view (map, trend or ranking): ......................................
   Supporting views: .......................................................
   Notes, sources and definitions: .........................................

5. FILTERS (slicers)
   [ ] Country     [ ] Region     [ ] Year     [ ] Indicator     [ ] Other: ..........
   Default view when the dashboard opens: ...................................
   Does every chart respond to every filter? If not, say which do not: ......

6. CHECKS BEFORE SHARING
   [ ] Every chart has a title, units and a source note.
   [ ] Missing data are shown as missing, not zero.
   [ ] Colours are consistent across views and readable by colour-blind users.
   [ ] Filters are labelled and the current selection is visible.
   [ ] It works on a small screen, or a static summary exists for phones and print.
   [ ] A tester from the audience could answer the questions in section 2 unaided.
"""

INFOGRAPHIC = f"""
INFOGRAPHIC PLANNING TEMPLATE
{COURSE}

1. MESSAGE
   Main message in one sentence (it becomes the headline): ..................
   Audience: ...............................................................
   What should the reader think, feel or do afterwards? ....................

2. EVIDENCE (three to five facts that support the message)
   | Fact | Value, unit and year | Source |
   |------|----------------------|--------|
   |      |                      |        |
   |      |                      |        |
   |      |                      |        |

3. ORDER (the reading path, top to bottom)
   Headline -> key number -> supporting chart -> context -> what it means -> source
   My order: ...............................................................

4. DESIGN
   [ ] One main chart, not many small decorative ones.
   [ ] Icons only where they help (and counted icons are to scale).
   [ ] One highlight colour; the rest neutral.
   [ ] Large key numbers with units and years.
   [ ] Plenty of white space; aligned to a simple grid.

5. CHECKS
   [ ] Every number has a source and year.
   [ ] No chart distorts proportions (bars start at zero; no 3D).
   [ ] Text contrast is sufficient and text is readable when printed or on a phone.
   [ ] An alternative text version (or caption) gives the message and key numbers.
   [ ] People and places are described with dignity; Africa is not treated as one place.
"""

CAPSTONE_TEMPLATE = f"""
CAPSTONE DATA STORY TEMPLATE
{COURSE}

Fill in each section. Allow 3 to 5 hours in all. Your capstone stays with you:
you assess it yourself against the rubric (capstone-rubric.txt). Nothing is submitted.

1. RESEARCH QUESTION
   Theme (energy access, economic growth, education, employment, climate resilience,
   food security, gender equality, urban development or public health): ..........
   Question (who, what, where, when): ..........................................
   Why it matters, and for whom: ................................................

2. DATA SOURCES
   | Dataset | Publisher | Indicator code / definition | Unit | Years | Licence | Link | Retrieved |
   |---------|-----------|-----------------------------|------|-------|---------|------|-----------|
   |         |           |                             |      |       |         |      |           |
   Why I trust these data (and their limits): ...................................

3. PREPARATION LOG (every step, in order)
   Step 1: ......................................................................
   Step 2: ......................................................................
   Rows before and after each join or filter: ...................................
   Missing values and how I handled them: .......................................

4. VISUALIZATIONS (at least three)
   Chart 1 - question it answers: ............ chart type and why: ............
             insight title: ...............................................
   Chart 2 - question it answers: ............ chart type and why: ............
             insight title: ...............................................
   Chart 3 - question it answers: ............ chart type and why: ............
             insight title: ...............................................

5. PATTERNS
   What the charts show (precise, with numbers, years and units): ...............
   Associations vs causes - what the data can and cannot say: ...................

6. INFOGRAPHIC OR DASHBOARD
   Main message (one sentence): .................................................
   Audience and format: .........................................................

7. FINDINGS AND LIMITATIONS (about 300 words)
   Findings: ....................................................................
   Limitations (measurement, coverage, missing data, comparability): ...........
   Ethics (how people and places are described; privacy): ......................

8. STRUCTURED SELF-ASSESSMENT (rubric in capstone-rubric.txt)
   Score each criterion as strong (full points), developing (about half) or missing (0).
   | Criterion                      | Max | My score | Evidence in my work |
   |--------------------------------|-----|----------|---------------------|
   | Research question              |  10 |          |                     |
   | Data source and credibility    |  10 |          |                     |
   | Preparation and documentation  |  15 |          |                     |
   | Visualization choice           |  15 |          |                     |
   | Design and integrity           |  15 |          |                     |
   | Patterns and interpretation    |  15 |          |                     |
   | Infographic or dashboard       |  10 |          |                     |
   | Limitations and ethics         |  10 |          |                     |
   | TOTAL                          | 100 |          |                     |
   The criterion I will strengthen first, and how: ..............................
"""

RUBRIC = f"""
CAPSTONE SELF-ASSESSMENT RUBRIC (100 points)
{COURSE}

Score each criterion: strong = full points; developing = about half; missing = 0.
Aim for at least 70. This rubric is for your own self-assessment; Tamu Academy does not
review or grade capstones, and the course certificate is not an accredited qualification.

1. RESEARCH QUESTION (10)
   Strong: specific about who, what, where and when; answerable with the data you have.
   Developing: a topic rather than a question, or too broad to answer with the data.

2. DATA SOURCE AND CREDIBILITY (10)
   Strong: a credible source cited with indicator definitions, years, units, licence and
   retrieval date. Developing: source named but definitions, years or licence missing.

3. PREPARATION AND DOCUMENTATION (15)
   Strong: cleaning, reshaping and joins recorded so another person could reproduce the
   dataset; row counts before and after joins. Developing: steps described loosely.

4. VISUALIZATION CHOICE (15)
   Strong: at least three charts, each suited to its question (comparison, change,
   distribution, relationship, part of a whole, geography or flow).
   Developing: fewer than three, or a chart type that hides the pattern.

5. DESIGN AND INTEGRITY (15)
   Strong: insight titles, units, honest scales (bars from zero), accessible colour,
   direct labels and source notes. Developing: some of these missing.

6. PATTERNS AND INTERPRETATION (15)
   Strong: patterns described precisely with numbers, years and units; association not
   confused with causation. Developing: vague or overstated claims.

7. INFOGRAPHIC OR DASHBOARD (10)
   Strong: one clear message, consistent design, accessible (alt text or a text summary).
   Developing: several competing messages, or decoration that distracts.

8. LIMITATIONS AND ETHICS (10)
   Strong: honest limitations (measurement, coverage, missing data, comparability) and
   respectful framing of people and places. Developing: limitations listed but generic.
"""


# ── Excel workbooks ────────────────────────────────────────────────────────

def xl_styles():
    from openpyxl.styles import Alignment, Font, PatternFill
    return {
        'title': Font(name='Calibri', size=14, bold=True),
        'bold': Font(name='Calibri', bold=True),
        'head_fill': PatternFill('solid', fgColor='F3E7CF'),
        'wrap': Alignment(wrap_text=True, vertical='top'),
    }


def write_rows(ws, rows, header=True, typed=True):
    st = xl_styles()
    for r, row in enumerate(rows, start=1):
        for c, value in enumerate(row, start=1):
            v = value
            if typed and r > 1 and isinstance(v, str) and re.fullmatch(r'-?\d+(\.\d+)?', v):
                v = float(v) if '.' in v else int(v)
            cell = ws.cell(row=r, column=c, value=v)
            if header and r == 1:
                cell.font = st['bold']
                cell.fill = st['head_fill']
    for c in range(1, len(rows[0]) + 1):
        width = max(len(str(row[c - 1])) for row in rows if len(row) >= c)
        ws.column_dimensions[ws.cell(row=1, column=c).column_letter].width = min(max(10, width + 2), 40)
    ws.freeze_panes = 'A2'


def instructions_sheet(ws, title, paragraphs):
    st = xl_styles()
    ws['A1'] = title
    ws['A1'].font = st['title']
    ws.column_dimensions['A'].width = 110
    for i, text in enumerate(paragraphs, start=3):
        ws.cell(row=i, column=1, value=text).alignment = st['wrap']


def csv_rows(name):
    with open(OUT / name, encoding='utf-8') as fh:
        return list(csv.reader(fh))


def merge_workbook():
    from openpyxl import Workbook
    wb = Workbook()
    ws = wb.active
    ws.title = 'Instructions'
    instructions_sheet(ws, 'Module 2 merge practice: electricity access and GDP per capita', [
        COURSE,
        'Goal: build one clean long table with one row per country and year: iso3, country, un_m49_subregion, year, electricity_access_pct, gdp_per_capita_usd2015_2023.',
        '1. Electricity_wide_messy: real World Bank values for 18 countries, 2015-2023, with deliberate formatting problems. Find and fix them: a duplicate row, missing-value codes ("n/a", ".."), a value stored as text with a % sign, and country names that do not match the codes table exactly.',
        '2. Reshape the cleaned table from wide (one column per year) to long (one row per country and year). In Excel: Data > From Table/Range, select the year columns, then Transform > Unpivot Columns. In Google Sheets or LibreOffice, use a formula or copy the blocks by hand.',
        '3. Country_codes: add the ISO3 code to each row. Join on the code, not the name, from then on.',
        '4. UN_subregions and GDP_per_capita_2023: join both to your long table on iso3 (XLOOKUP, VLOOKUP or INDEX/MATCH, or a Power Query merge). GDP is one 2023 value per country, repeated for every year.',
        '5. Check: the finished table has 162 rows (18 countries x 9 years). Eritrea and South Sudan have no 2023 GDP value in the World Bank data: leave those cells blank, never zero.',
        '6. Compare your table with the Solution sheet. It is hidden: right-click any sheet tab > Unhide > Solution. In LibreOffice: Sheet > Show Sheet.',
        f'Source: {WDI}. Indicators EG.ELC.ACCS.ZS (access to electricity, % of population) and NY.GDP.PCAP.KD (GDP per capita, constant 2015 US$). Sub-regions: UN Statistics Division, M49 standard. The messy sheet changes only the formatting of real values, never the values themselves.',
        'Independently developed by Tamu Academy. Not affiliated with or endorsed by the World Bank or the United Nations.',
    ])
    sheets = [
        ('Electricity_wide_messy', 'm2-electricity-access-wide-messy.csv', False),
        ('Country_codes', 'm2-country-codes.csv', True),
        ('UN_subregions', 'm2-un-m49-subregions.csv', True),
        ('GDP_per_capita_2023', 'm2-gdp-per-capita-2023.csv', True),
        ('Solution', 'm2-solution-merged-long.csv', True),
    ]
    for title, name, typed in sheets:
        ws = wb.create_sheet(title)
        rows = csv_rows(name)
        if not typed:
            # Keep the deliberate problems: real numbers stay numbers, codes stay text.
            fixed = [rows[0]]
            for row in rows[1:]:
                out = [row[0]]
                for v in row[1:]:
                    out.append(float(v) if re.fullmatch(r'-?\d+(\.\d+)?', v) else v)
                fixed.append(out)
            write_rows(ws, fixed, typed=False)
        else:
            write_rows(ws, rows)
        if title == 'Solution':
            ws.sheet_state = 'hidden'
    path = OUT / 'm2-merge-practice.xlsx'
    wb.save(path)
    return path


def electricity_workbook():
    from openpyxl import Workbook
    from openpyxl.chart import LineChart, Reference
    from openpyxl.worksheet.datavalidation import DataValidation
    from openpyxl.worksheet.table import Table, TableStyleInfo

    rows = read_csv('m5-electricity-access-africa-2000-2024.csv')
    cols = list(rows[0].keys())
    wb = Workbook()
    ws = wb.active
    ws.title = 'Instructions'
    instructions_sheet(ws, 'Module 5 workbook: electricity access in Africa, 2000-2024', [
        COURSE,
        'Data: an Excel table named ElectricityData, one row per country and year, for all 54 African countries: access to electricity (total, urban and rural, % of population) and population. Blank cells mean the World Bank publishes no value for that country and year.',
        'Country_view: choose a country from the drop-down list in cell B2. The values and the line chart update automatically (formulas read the Data sheet).',
        'This workbook does not contain PivotTables or slicers. You build them yourself, following Lesson 5.2:',
        '  1. Click any cell in the Data sheet. Insert > PivotTable > New Worksheet.',
        '  2. Put un_m49_subregion in Rows, year in Filters (choose 2023), and electricity_access_pct in Values. Set Values to Average (Value Field Settings > Summarize by Average).',
        '  3. Insert > Slicer, and add slicers for un_m49_subregion and year. Click a slicer button to filter the PivotTable.',
        '  4. With the PivotTable selected, Insert > PivotChart > Clustered Bar. Connect the slicers to the chart too (Slicer > Report Connections).',
        '  Google Sheets: Insert > Pivot table, then Data > Add a slicer. LibreOffice Calc: Insert > Pivot Table (LibreOffice has no slicers; use the page field filter).',
        '5. Compare your averages with the Solution sheet. Note that a simple average of country percentages is not the share of the region\'s people with access: the Solution sheet shows both.',
        f'Source: {WDI}. Indicators EG.ELC.ACCS.ZS, EG.ELC.ACCS.UR.ZS, EG.ELC.ACCS.RU.ZS and SP.POP.TOTL. Sub-regions: UN Statistics Division, M49.',
        'Independently developed by Tamu Academy. Not affiliated with or endorsed by the World Bank or the United Nations.',
    ])

    data = wb.create_sheet('Data')
    for c, name in enumerate(cols, start=1):
        data.cell(row=1, column=c, value=name)
    numeric = {'year', 'electricity_access_pct', 'electricity_access_urban_pct', 'electricity_access_rural_pct', 'population'}
    for r, row in enumerate(rows, start=2):
        for c, name in enumerate(cols, start=1):
            v = row[name]
            if name in numeric:
                v = None if v == '' else (int(float(v)) if name in ('year', 'population') else float(v))
            data.cell(row=r, column=c, value=v)
    last = len(rows) + 1
    end_col = data.cell(row=1, column=len(cols)).column_letter
    table = Table(displayName='ElectricityData', ref=f'A1:{end_col}{last}')
    table.tableStyleInfo = TableStyleInfo(name='TableStyleMedium2', showRowStripes=True)
    data.add_table(table)
    for c, w in zip('ABCDEFGH', [7, 26, 18, 7, 22, 28, 28, 13]):
        data.column_dimensions[c].width = w
    data.freeze_panes = 'A2'

    # Country list for the drop-down.
    countries = sorted({r['country'] for r in rows})
    lists = wb.create_sheet('Lists')
    lists['A1'] = 'country'
    for i, name in enumerate(countries, start=2):
        lists.cell(row=i, column=1, value=name)
    lists.sheet_state = 'hidden'

    cv = wb.create_sheet('Country_view', 1)
    st = xl_styles()
    cv['A1'] = 'Country view: choose a country in B2'
    cv['A1'].font = st['title']
    cv['A2'] = 'Country'
    cv['A2'].font = st['bold']
    cv['B2'] = 'Kenya'
    dv = DataValidation(type='list', formula1=f'=Lists!$A$2:$A${len(countries) + 1}', allow_blank=False)
    dv.error = 'Choose a country from the list.'
    dv.prompt = 'Choose a country'
    cv.add_data_validation(dv)
    dv.add('B2')
    heads = ['year', 'Total (%)', 'Urban (%)', 'Rural (%)']
    for c, h in enumerate(heads, start=1):
        cell = cv.cell(row=4, column=c, value=h)
        cell.font = st['bold']
        cell.fill = st['head_fill']
    series_cols = {'Total (%)': 'E', 'Urban (%)': 'F', 'Rural (%)': 'G'}
    years = list(range(2000, 2025))
    for i, y in enumerate(years, start=5):
        cv.cell(row=i, column=1, value=y)
        for c, h in enumerate(heads[1:], start=2):
            col = series_cols[h]
            # AVERAGEIFS over one matching row; blank source values give #N/A, which the chart skips.
            cv.cell(row=i, column=c, value=f'=IFERROR(AVERAGEIFS(Data!${col}$2:${col}${last},Data!$B$2:$B${last},$B$2,Data!$D$2:$D${last},$A{i}),NA())')
            cv.cell(row=i, column=c).number_format = '0.0'
    for c, w in zip('ABCD', [10, 12, 12, 12]):
        cv.column_dimensions[c].width = w
    cv.column_dimensions['B'].width = 26
    chart = LineChart()
    chart.title = 'Access to electricity (% of population)'
    chart.y_axis.title = '% of population'
    chart.x_axis.title = 'Year'
    chart.y_axis.scaling.min = 0
    chart.y_axis.scaling.max = 100
    chart.height = 9
    chart.width = 18
    end = 4 + len(years)
    chart.add_data(Reference(cv, min_col=2, max_col=4, min_row=4, max_row=end), titles_from_data=True)
    chart.set_categories(Reference(cv, min_col=1, min_row=5, max_row=end))
    cv.add_chart(chart, 'F4')
    cv.cell(row=end + 2, column=1, value=f'Source: {WDI}.')

    # Solution: values computed here from the same data.
    sol = wb.create_sheet('Solution')
    sol['A1'] = 'Solution: 2023 sub-region averages and rankings'
    sol['A1'].font = st['title']
    y2023 = [r for r in rows if r['year'] == '2023' and r['electricity_access_pct'] != '']
    regions = sorted({r['un_m49_subregion'] for r in rows})
    out = [['un_m49_subregion', 'countries with data', 'simple average of country rates (%)', 'population-weighted (% of people)', 'people without access (millions)']]
    for reg in regions:
        sub = [r for r in y2023 if r['un_m49_subregion'] == reg]
        vals = [float(r['electricity_access_pct']) for r in sub]
        pops = [float(r['population']) for r in sub]
        weighted = sum(v * p for v, p in zip(vals, pops)) / sum(pops)
        without = sum((100 - v) / 100 * p for v, p in zip(vals, pops)) / 1e6
        out.append([reg, len(sub), round(statistics.mean(vals), 1), round(weighted, 1), round(without, 1)])
    for r, row in enumerate(out, start=3):
        for c, v in enumerate(row, start=1):
            cell = sol.cell(row=r, column=c, value=v)
            if r == 3:
                cell.font = st['bold']
                cell.fill = st['head_fill']
    ranked = sorted(y2023, key=lambda r: -float(r['electricity_access_pct']))
    base = len(out) + 5
    sol.cell(row=base, column=1, value='Top five, 2023 (several countries report 100%; ties listed alphabetically)').font = st['bold']
    ranked_alpha = sorted(y2023, key=lambda r: (-float(r['electricity_access_pct']), r['country']))
    for i, r in enumerate(ranked_alpha[:5]):
        sol.cell(row=base + 1 + i, column=1, value=r['country'])
        sol.cell(row=base + 1 + i, column=2, value=float(r['electricity_access_pct']))
    base2 = base + 8
    sol.cell(row=base2, column=1, value='Bottom five, 2023').font = st['bold']
    for i, r in enumerate(sorted(y2023, key=lambda r: float(r['electricity_access_pct']))[:5]):
        sol.cell(row=base2 + 1 + i, column=1, value=r['country'])
        sol.cell(row=base2 + 1 + i, column=2, value=float(r['electricity_access_pct']))
    sol.cell(row=base2 + 8, column=1, value='Why the two averages differ: the simple average gives each country equal weight; the population-weighted figure counts people, so large countries with low access pull it down.').alignment = st['wrap']
    sol.cell(row=base2 + 9, column=1, value=f'Countries without a 2023 value: {", ".join(sorted({r["country"] for r in rows} - {r["country"] for r in y2023})) or "none"}.')
    for c, w in zip('ABCDE', [34, 20, 32, 32, 30]):
        sol.column_dimensions[c].width = w
    path = OUT / 'm5-electricity-access-workbook.xlsx'
    wb.save(path)
    return path, out, ranked_alpha[:5], sorted(y2023, key=lambda r: float(r['electricity_access_pct']))[:5]


# ── Outline map PDF ────────────────────────────────────────────────────────

def parse_path(d):
    """SVG path with M/L/H/V/Z (absolute) and h/v (relative) into rings."""
    rings, ring, x, y = [], [], 0.0, 0.0
    for cmd, args in re.findall(r'([MLHVZmlhvz])([^MLHVZmlhvz]*)', d):
        nums = [float(n) for n in re.findall(r'-?\d+(?:\.\d+)?', args)]
        if cmd == 'M':
            if ring:
                rings.append(ring)
            x, y = nums[0], nums[1]
            ring = [(x, y)]
            for i in range(2, len(nums), 2):
                x, y = nums[i], nums[i + 1]
                ring.append((x, y))
        elif cmd == 'L':
            for i in range(0, len(nums), 2):
                x, y = nums[i], nums[i + 1]
                ring.append((x, y))
        elif cmd in 'Hh':
            for n in nums:
                x = n if cmd == 'H' else x + n
                ring.append((x, y))
        elif cmd in 'Vv':
            for n in nums:
                y = n if cmd == 'V' else y + n
                ring.append((x, y))
        elif cmd in 'Zz':
            if ring:
                rings.append(ring)
            ring = []
    if ring:
        rings.append(ring)
    return rings


def ring_area_centroid(ring):
    a = cx = cy = 0.0
    for (x0, y0), (x1, y1) in zip(ring, ring[1:] + ring[:1]):
        f = x0 * y1 - x1 * y0
        a += f
        cx += (x0 + x1) * f
        cy += (y0 + y1) * f
    if abs(a) < 1e-9:
        return 0.0, ring[0]
    return abs(a) / 2, (cx / (3 * a), cy / (3 * a))


def outline_map():
    import matplotlib
    matplotlib.use('Agg')
    import matplotlib.pyplot as plt
    from matplotlib.patches import Polygon

    geo = json.loads((RAW / 'africa-equal-earth.json').read_text())
    fig = plt.figure(figsize=(8.27, 11.69))  # A4 portrait
    ax = fig.add_axes([0.04, 0.07, 0.92, 0.84])
    ax.set_xlim(0, geo['width'])
    ax.set_ylim(geo['height'], 0)
    ax.set_aspect('equal')
    ax.axis('off')
    labels = []
    for iso, shape in geo['shapes'].items():
        rings = parse_path(shape['d'])
        best = (0, None)
        for ring in rings:
            ax.add_patch(Polygon(ring, closed=True, facecolor='white', edgecolor='#333333', linewidth=0.5))
            area, c = ring_area_centroid(ring)
            if area > best[0]:
                best = (area, c)
        if best[1] is not None:
            labels.append((iso, best[0], best[1]))
    for iso, area, (cx, cy) in labels:
        size = 6.5 if area > 900 else 4.5
        ax.text(cx, cy, iso, ha='center', va='center', fontsize=size, color='#222222')
    fig.text(0.5, 0.955, 'Africa: outline map for colouring by hand', ha='center', fontsize=15, weight='bold')
    fig.text(0.5, 0.932, 'Equal Earth projection (equal-area). Countries labelled with ISO3 codes; see m2-un-m49-subregions.csv for names.',
             ha='center', fontsize=8.5)
    fig.text(0.5, 0.04, 'Legend: ______________________________________________   Title: ______________________________',
             ha='center', fontsize=8.5)
    fig.text(0.5, 0.02, 'Country outlines: Natural Earth 1:50m (public domain), simplified; Somaliland drawn as part of Somalia, as in World Bank data. '
             'Tamu Academy, Data That Tells a Story.', ha='center', fontsize=6.5, color='#444444')
    path = OUT / 'africa-outline-map.pdf'
    fig.savefig(path, metadata={'Title': 'Africa outline map (Equal Earth)', 'Author': 'Tamu Academy', 'Creator': 'Tamu Academy', 'Producer': 'Tamu Academy'})
    plt.close(fig)
    return path, len(labels)


# ── Model capstone pack ────────────────────────────────────────────────────

def capstone_model():
    import matplotlib
    matplotlib.use('Agg')
    import matplotlib.pyplot as plt
    from matplotlib import font_manager

    fonts = os.environ.get('DS_FONTS')
    family = 'DejaVu Sans'
    if fonts and Path(fonts, 'DMSans-Regular.ttf').exists():
        for f in Path(fonts).glob('DMSans-*.ttf'):
            font_manager.fontManager.addfont(str(f))
        family = 'DM Sans'
    plt.rcParams.update({'font.family': family, 'axes.spines.top': False, 'axes.spines.right': False})

    rows = [r for r in read_csv('m5-electricity-access-africa-2000-2024.csv') if r['iso3'] == 'KEN']
    years = [int(r['year']) for r in rows]
    total = [num(r['electricity_access_pct']) for r in rows]
    urban = [num(r['electricity_access_urban_pct']) for r in rows]
    rural = [num(r['electricity_access_rural_pct']) for r in rows]
    pop = [num(r['population']) for r in rows]
    by_year = {int(r['year']): r for r in rows}
    # Urban share of population from the starter panel (SP.URB.TOTL.IN.ZS).
    urb_share = {}
    with open(OUT / 'm6-capstone-starter-panel-2000-2024.csv', encoding='utf-8') as fh:
        for r in csv.DictReader(fh):
            if r['iso3'] == 'KEN' and r['wb_indicator_code'] == 'SP.URB.TOTL.IN.ZS' and r['value']:
                urb_share[int(r['year'])] = float(r['value'])
    without = [(100 - t) / 100 * p / 1e6 if t is not None else None for t, p in zip(total, pop)]
    y23 = by_year[2023]
    t23, p23 = float(y23['electricity_access_pct']), float(y23['population'])
    u23, r23 = float(y23['electricity_access_urban_pct']), float(y23['electricity_access_rural_pct'])
    us = urb_share[2023] / 100
    rural_without = (1 - us) * p23 * (100 - r23) / 100 / 1e6
    without23 = (100 - t23) / 100 * p23 / 1e6
    gold, teal, grey, ink = '#b8862b', '#2f8f91', '#9a9a9a', '#222222'
    src = f'Source: {WDI}, EG.ELC.ACCS.ZS'
    pngs = {}

    def save(fig, name):
        buf = io.BytesIO()
        fig.savefig(buf, format='png', dpi=110)
        plt.close(fig)
        pngs[name] = buf.getvalue()

    fig, ax = plt.subplots(figsize=(10, 5.6))
    ax.plot(years, total, color=gold, linewidth=3)
    ax.scatter([2010], [by_year[2010]['electricity_access_pct']], color=ink, zorder=3)
    ax.annotate('2010: 19.2%, a break in the series\n(likely a survey-estimate artefact)', xy=(2010, 19.2), xytext=(2011, 4),
                fontsize=10, arrowprops=dict(arrowstyle='->', color=ink))
    ax.text(2024.3, total[-1], f'{total[-1]:.0f}%', va='center', fontsize=11, color=gold, weight='bold')
    ax.text(1999.7, total[0] + 4, f'{total[0]:.0f}%', fontsize=11, color=gold, weight='bold')
    ax.set_ylim(0, 100)
    ax.set_ylabel('% of population')
    fig.suptitle('Kenya\u2019s electricity access rose from 15% to 77% between 2000 and 2024', x=0.02, ha='left', fontsize=14, weight='bold')
    ax.set_title('Access to electricity, % of population, 2000\u20132024', loc='left', fontsize=10, color='#555555')
    fig.text(0.02, 0.01, src, fontsize=8, color='#555555')
    fig.subplots_adjust(top=0.85, bottom=0.12, left=0.08, right=0.94)
    save(fig, '1-national-trend.png')

    fig, ax = plt.subplots(figsize=(10, 5.6))
    ax.plot(years, urban, color=teal, linewidth=3)
    ax.plot(years, rural, color=gold, linewidth=3)
    ax.text(2024.3, urban[-1], 'Urban', color=teal, va='center', fontsize=11, weight='bold')
    ax.text(2024.3, rural[-1], 'Rural', color=gold, va='center', fontsize=11, weight='bold')
    ax.set_ylim(0, 100)
    ax.set_xlim(1999, 2027)
    ax.set_ylabel('% of population')
    fig.suptitle(f'Rural access has caught up fast, but still trails urban access ({r23:.1f}% vs {u23:.1f}% in 2023)', x=0.02, ha='left', fontsize=13, weight='bold')
    ax.set_title('Access to electricity, urban and rural, % of each population, 2000\u20132024', loc='left', fontsize=10, color='#555555')
    fig.text(0.02, 0.01, f'Source: {WDI}, EG.ELC.ACCS.UR.ZS and EG.ELC.ACCS.RU.ZS', fontsize=8, color='#555555')
    fig.subplots_adjust(top=0.85, bottom=0.12, left=0.08, right=0.96)
    save(fig, '2-urban-rural.png')

    fig, ax = plt.subplots(figsize=(10, 5.6))
    sel = [y for y in (2000, 2005, 2010, 2015, 2020, 2023)]
    vals = [without[years.index(y)] for y in sel]
    ax.bar([str(y) for y in sel], vals, color=[grey] * (len(sel) - 1) + [gold])
    for i, v in enumerate(vals):
        ax.text(i, v + 0.5, f'{v:.1f}m', ha='center', fontsize=11)
    ax.set_ylabel('People without access (millions)')
    ax.set_ylim(0, max(vals) * 1.15)
    fig.suptitle(f'About {without23:.1f} million Kenyans still lacked electricity in 2023', x=0.02, ha='left', fontsize=14, weight='bold')
    ax.set_title('People without access = population \u00d7 (100 \u2212 access rate) / 100', loc='left', fontsize=10, color='#555555')
    fig.text(0.02, 0.01, f'Source: Tamu Academy calculation from {WDI}, EG.ELC.ACCS.ZS and SP.POP.TOTL', fontsize=8, color='#555555')
    fig.subplots_adjust(top=0.85, bottom=0.12, left=0.08, right=0.96)
    save(fig, '3-people-without-access.png')

    fig = plt.figure(figsize=(6, 8.5))
    fig.patch.set_facecolor('#fbf6ec')
    fig.text(0.07, 0.93, 'Power for most,\nnot yet for all', fontsize=24, weight='bold', va='top', color=ink)
    fig.text(0.07, 0.79, 'Kenya, access to electricity', fontsize=12, color='#555555')
    fig.text(0.07, 0.70, f'{total[0]:.0f}% \u2192 {total[-1]:.0f}%', fontsize=34, weight='bold', color=gold)
    fig.text(0.07, 0.655, 'of people had access, 2000 \u2192 2024', fontsize=11, color=ink)
    fig.text(0.07, 0.56, f'{without23:.1f} million', fontsize=30, weight='bold', color=ink)
    fig.text(0.07, 0.52, 'people still without electricity in 2023', fontsize=11, color=ink)
    fig.text(0.07, 0.45, f'About {rural_without:.0f} million of them live in rural areas', fontsize=11, color=ink)
    ax = fig.add_axes([0.07, 0.2, 0.86, 0.2])
    ax.barh(['Urban', 'Rural'], [u23, r23], color=[teal, gold])
    ax.set_xlim(0, 100)
    for i, (name, v) in enumerate([('Urban', u23), ('Rural', r23)]):
        ax.text(2, i, name, va='center', fontsize=11, color='white', weight='bold')
        ax.text(v + 1, i, f'{v:.1f}%', va='center', fontsize=11)
    ax.set_yticks([])
    ax.set_title('Access in 2023', loc='left', fontsize=11)
    ax.spines[['top', 'right']].set_visible(False)
    fig.text(0.07, 0.11, 'Next step: county data (KNBS) to see where rural gaps are largest.', fontsize=9.5, color=ink, wrap=True)
    fig.text(0.07, 0.04, f'Source: {WDI}.\nTamu Academy model capstone.', fontsize=7.5, color='#555555')
    save(fig, '4-infographic.png')

    data_csv = io.StringIO()
    w = csv.writer(data_csv, lineterminator='\n')
    w.writerow(['iso3', 'country', 'year', 'electricity_access_pct', 'electricity_access_urban_pct', 'electricity_access_rural_pct', 'population', 'urban_population_pct', 'people_without_access_millions'])
    for r, wo in zip(rows, without):
        y = int(r['year'])
        w.writerow([r['iso3'], r['country'], y, r['electricity_access_pct'], r['electricity_access_urban_pct'], r['electricity_access_rural_pct'],
                    r['population'], urb_share.get(y, ''), '' if wo is None else f'{wo:.2f}'])

    report = f"""
MODEL CAPSTONE: KENYA'S ELECTRICITY ACCESS, 2000-2024
{COURSE}
A worked example of the capstone. Your own capstone can follow this structure.

1. RESEARCH QUESTION
   Theme: energy access.
   Question: How has Kenya's electricity access changed since 2000, and who is still left out?
   Why it matters: electricity supports health care, schooling, livelihoods and safety. The
   national rate hides who still lacks a connection.

2. DATA SOURCES
   | Dataset | Publisher | Code | Unit | Years | Licence | Retrieved |
   | Access to electricity | World Bank WDI (from the ESMAP SDG 7.1.1 dataset) | EG.ELC.ACCS.ZS | % of population | 2000-2024 | CC BY 4.0 | {RETRIEVED} |
   | Access, urban / rural | World Bank WDI | EG.ELC.ACCS.UR.ZS / EG.ELC.ACCS.RU.ZS | % of urban / rural population | 2000-2024 | CC BY 4.0 | {RETRIEVED} |
   | Population | World Bank WDI | SP.POP.TOTL | people | 2000-2024 | CC BY 4.0 | {RETRIEVED} |
   | Urban population | World Bank WDI | SP.URB.TOTL.IN.ZS | % of total population | 2000-2024 | CC BY 4.0 | {RETRIEVED} |
   Credibility: an official, documented international source; the indicator is compiled from
   industry data, national surveys and international sources, so single years can differ in method.

3. PREPARATION LOG
   Step 1: Filtered the capstone starter panel to iso3 = KEN (25 years x 5 indicators).
   Step 2: Reshaped from long to wide: one row per year, one column per indicator (25 rows).
   Step 3: Calculated people without access = population x (100 - access) / 100.
   Step 4: Estimated rural people without access = population x (1 - urban share) x (100 - rural access) / 100.
   Step 5: Checked 2000, 2010, 2023 and 2024 against the World Bank website. No values missing.
   File: kenya-electricity-2000-2024.csv (in this folder).

4. VISUALIZATIONS
   Chart 1 (1-national-trend.png): line chart, because the question is change over time.
     Insight title: "Kenya's electricity access rose from 15% to 77% between 2000 and 2024".
   Chart 2 (2-urban-rural.png): two-line chart, to compare two groups over time.
     Insight title: "Rural access has caught up fast, but still trails urban access".
   Chart 3 (3-people-without-access.png): column chart of selected years, to show a count.
     Insight title: "About {without23:.1f} million Kenyans still lacked electricity in 2023".

5. PATTERNS
   Access rose from {total[0]:.1f}% in 2000 to {total[-1]:.1f}% in 2024; growth accelerated after 2015.
   The 2010 value (19.2%) breaks the trend (2008: 30.3%; 2012: 38.1%) and is annotated, not removed.
   Rural access rose from {rural[0]:.1f}% to {r23:.1f}% (2023); urban access was {u23:.1f}% in 2023.
   These are associations over time; the data alone do not show which policies caused the rise.

6. INFOGRAPHIC
   4-infographic.png. Main message: "Kenya's electricity access rose from 15% to 77% between
   2000 and 2024, but about {without23:.0f} million people still lacked access in 2023, most of them
   in rural areas."

7. FINDINGS AND LIMITATIONS
   Kenya's electricity access rose from {total[0]:.1f}% in 2000 to {total[-1]:.1f}% in 2024. About
   {without23:.1f} million people still lacked access in 2023 (population {p23 / 1e6:.1f} million x
   {100 - t23:.1f}%), and rural access ({r23:.1f}%) remained well below urban access ({u23:.1f}%); about
   {rural_without:.0f} million of the {without23:.1f} million people without access lived in rural areas.
   Limitations: the national series is compiled from industry data, national surveys and
   international sources, so individual years can differ in method; the 2010 value is treated as
   a measurement artefact rather than a real fall. Access means a connection or off-grid source,
   not reliable or affordable supply. The rural estimate combines three rates and is approximate.
   The data are national, urban and rural averages; county-level patterns need Kenya National
   Bureau of Statistics data.
   Ethics: people without access are described as people, not as a problem; no region is blamed.

8. SELF-ASSESSMENT
   | Criterion                     | Max | Score | Evidence |
   | Research question             |  10 |  10   | who, what, where and when are specific |
   | Data source and credibility   |  10 |  10   | codes, units, years, licence, retrieval date |
   | Preparation and documentation |  15 |  15   | five logged steps; extract included |
   | Visualization choice          |  15 |  15   | three charts, each matched to its question |
   | Design and integrity          |  15 |  13   | honest scales and sources; chart 3 omits some years |
   | Patterns and interpretation   |  15 |  13   | precise; could test the post-2015 acceleration |
   | Infographic or dashboard      |  10 |   8   | one message; needs a text version for screen readers |
   | Limitations and ethics        |  10 |  10   | measurement, coverage and framing discussed |
   | TOTAL                         | 100 |  94   |          |
   To strengthen first: add a text alternative for the infographic, and county data.

Independently developed by Tamu Academy. Not affiliated with or endorsed by the World Bank.
"""
    path = OUT / 'capstone-model-example.zip'
    with zipfile.ZipFile(path, 'w', zipfile.ZIP_DEFLATED) as z:
        def add(name, data):
            info = zipfile.ZipInfo(f'capstone-model-example/{name}', date_time=(2026, 12, 28, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(info, data)
        add('README-model-capstone.txt', report.strip('\n') + '\n')
        add('kenya-electricity-2000-2024.csv', data_csv.getvalue())
        for name, data in pngs.items():
            add(name, data)
    return path, {'without23': without23, 'rural_without': rural_without, 't2000': total[0], 't2024': total[-1]}


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    chart_guide()
    write_text('data-cleaning-checklist.txt', CLEANING)
    write_text('visualization-design-checklist.txt', DESIGN)
    write_text('dashboard-planning-template.txt', DASHBOARD)
    write_text('infographic-planning-template.txt', INFOGRAPHIC)
    write_text('capstone-template.txt', CAPSTONE_TEMPLATE)
    write_text('capstone-rubric.txt', RUBRIC)
    merge_workbook()
    _, regions, top, bottom = electricity_workbook()
    _, n = outline_map()
    _, facts = capstone_model()
    print('regions', regions)
    print('top', [(r['country'], r['electricity_access_pct']) for r in top])
    print('bottom', [(r['country'], r['electricity_access_pct']) for r in bottom])
    print('map labels', n, 'capstone', facts)


if __name__ == '__main__':
    main()
