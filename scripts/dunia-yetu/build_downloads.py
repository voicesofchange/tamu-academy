"""Build Dunia Yetu's downloadable learner resources as accessible PDFs.

Reads the course content exported by dump_content.mjs (no answer keys) and
writes tagged-text PDFs with selectable text and a logical reading order to
public/downloads/dunia-yetu/. Tamu Academy branding: Cormorant headings, DM
Sans body, espresso and gold accents.

  node scripts/dunia-yetu/dump_content.mjs > /tmp/dy.json
  python3 scripts/dunia-yetu/build_downloads.py /tmp/dy.json
"""
import json, os, sys
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, ListFlowable, ListItem, KeepTogether)

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'public', 'downloads', 'dunia-yetu')
FONTS = os.path.expanduser('~/.fonts')
pdfmetrics.registerFont(TTFont('DMSans', os.path.join(FONTS, 'DMSans-Regular.ttf')))
pdfmetrics.registerFont(TTFont('DMSans-Bold', os.path.join(FONTS, 'DMSans-Bold.ttf')))
pdfmetrics.registerFont(TTFont('DMSans-Medium', os.path.join(FONTS, 'DMSans-Medium.ttf')))
pdfmetrics.registerFont(TTFont('Cormorant', os.path.join(FONTS, 'Cormorant-SemiBold.ttf')))
ESP = colors.HexColor('#24150f'); GOLD = colors.HexColor('#7A5809'); INK = colors.HexColor('#2b1d16'); MUTED = colors.HexColor('#5b4a3f'); RULE = colors.HexColor('#e8d9bd')

S = {
    'title': ParagraphStyle('title', fontName='Cormorant', fontSize=26, leading=30, textColor=ESP, spaceAfter=6),
    'eyebrow': ParagraphStyle('eyebrow', fontName='DMSans-Bold', fontSize=8.5, leading=11, textColor=GOLD, spaceAfter=4),
    'h1': ParagraphStyle('h1', fontName='Cormorant', fontSize=19, leading=23, textColor=ESP, spaceBefore=12, spaceAfter=4),
    'h2': ParagraphStyle('h2', fontName='DMSans-Bold', fontSize=11, leading=14, textColor=ESP, spaceBefore=9, spaceAfter=3),
    'body': ParagraphStyle('body', fontName='DMSans', fontSize=10, leading=14.5, textColor=INK, spaceAfter=5),
    'small': ParagraphStyle('small', fontName='DMSans', fontSize=8.5, leading=12, textColor=MUTED, spaceAfter=3),
    'cell': ParagraphStyle('cell', fontName='DMSans', fontSize=9, leading=12, textColor=INK),
    'cellb': ParagraphStyle('cellb', fontName='DMSans-Bold', fontSize=9, leading=12, textColor=INK),
}

def esc(t):
    return str(t).replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

def P(text, style='body'):
    return Paragraph(esc(text), S[style])

def bullets(items, style='body'):
    return ListFlowable([ListItem(P(i, style), leftIndent=12) for i in items], bulletType='bullet', start='\u2022', leftIndent=12, bulletFontName='DMSans', bulletFontSize=9)

def table(rows, widths, header=True):
    data = [[Paragraph(esc(c), S['cellb'] if (header and r == 0) else S['cell']) for c in row] for r, row in enumerate(rows)]
    t = Table(data, colWidths=widths, repeatRows=1 if header else 0)
    t.setStyle(TableStyle([('GRID', (0, 0), (-1, -1), 0.5, RULE), ('VALIGN', (0, 0), (-1, -1), 'TOP'),
                           ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#f5ecdb') if header else colors.white),
                           ('LEFTPADDING', (0, 0), (-1, -1), 5), ('RIGHTPADDING', (0, 0), (-1, -1), 5)]))
    return t

def lines(n):
    t = Table([[''] for _ in range(n)], colWidths=[170 * mm], rowHeights=[8 * mm] * n)
    t.setStyle(TableStyle([('LINEBELOW', (0, 0), (-1, -1), 0.5, RULE)]))
    return t

def build(name, title, story, subtitle='Dunia Yetu: Understanding Africa Through Earth Observation'):
    os.makedirs(OUT, exist_ok=True)
    path = os.path.join(OUT, name)
    def footer(canvas, doc):
        canvas.saveState()
        canvas.setFont('DMSans', 7.5); canvas.setFillColor(MUTED)
        canvas.drawString(20 * mm, 12 * mm, 'A Tamu Academy course \u00b7 Dunia Yetu \u00b7 tamuacademy.org')
        canvas.drawRightString(190 * mm, 12 * mm, f'Page {doc.page}')
        canvas.restoreState()
    doc = SimpleDocTemplate(path, pagesize=A4, leftMargin=20 * mm, rightMargin=20 * mm, topMargin=18 * mm, bottomMargin=20 * mm,
                            title=f'{title} \u2014 Dunia Yetu', author='Tamu Academy', subject=subtitle, lang='en')
    head = [P('TAMU ACADEMY \u00b7 DUNIA YETU', 'eyebrow'), Paragraph(esc(title), S['title']), P(subtitle, 'small'), Spacer(1, 6)]
    doc.build(head + story, onFirstPage=footer, onLaterPages=footer)
    print(name, os.path.getsize(path) // 1024, 'KB')

def main(src):
    d = json.load(open(src))
    c, mods, caps = d['course'], d['modules'], d['capstone']

    # 1. Learner's guide
    st = [P(t) for t in c['descriptionLong']]
    st += [P('Who this course is for', 'h1'), P(c['whoThisCourseIsFor']), P('What you will be able to do', 'h1'), bullets(c['learningOutcomes'])]
    st += [P('The six modules', 'h1'), table([['Module', 'Title', 'Time', 'What it covers']] + [[m['number'], m['title'], m['estimatedTime'], m['description']] for m in c['modules']], [18 * mm, 38 * mm, 26 * mm, 88 * mm])]
    st += [P('How each lesson works', 'h1'), bullets([
        'An opening question and a relatable example.', 'Plain explanations, with optional deeper science.', 'A diagram, animation or interactive activity, always with a written alternative.',
        'Key terms, an African case study or application, and a community reflection.', 'Graded questions with explanations, a summary, and the sources used.'])]
    st += [P('How you complete the course', 'h1'), bullets([
        'Answer every graded lesson question correctly (you can try again, and explanations are shown).', 'Complete each module\u2019s activity and reflection, and pass its five-question knowledge check (four correct answers needed).',
        'Modules open in order. Your progress saves automatically on any device.', 'Complete your final project, My Community from Space, on the project page, where it is saved privately to your account; assess it yourself against the rubric and mark it complete.',
        'You then receive a Tamu Academy Certificate of Completion. It confirms completion of an introductory course and is not a professional qualification.'])]
    st += [P('Studying with limited connectivity', 'h1'), bullets(['Use the course images and these printable resources.', 'Turn on Data saver in Tamu Academy.', 'Choose the supplied case study pathway for the final project.'])]
    st += [P('Privacy', 'h1'), P('Your answers, worksheet and project are private. Never write exact home addresses or personal details of other people in your work. The observation worksheet in Lesson 6.2 saves only on your device; the final project saves privately to your account.')]
    st += [P('About the sources', 'h1'), P('The course draws on openly published science and data from NASA, the U.S. Geological Survey, the European Copernicus programme, the World Bank and African sources, cited in every module and in the bibliography. None of these organisations sponsors, endorses or accredits the course; Tamu Academy developed it and issues its certificate.')]
    build('dunia-yetu-learners-guide.pdf', 'Learner\u2019s guide', st)

    # 2. Module revision sheets
    for k, m in enumerate(mods, 1):
        st = [P(f'Module {k} \u00b7 {m["estimatedTime"]}', 'eyebrow'), P('What you should be able to do', 'h1'), bullets(m['goals'])]
        for l in m['lessons']:
            block = [P(l['title'], 'h2'), P('Key points', 'small'), bullets(l['summary'] or [l['takeaway']])]
            if l['reflection']:
                block += [P('Reflect: ' + l['reflection'], 'small')]
            st += [KeepTogether(block)]
        st += [P('Key terms', 'h1'), table([['Term', 'Meaning']] + [[t['term'], t['meaning']] for t in m['keyTerms']], [45 * mm, 125 * mm])]
        st += [P('Check yourself', 'h1'), P('Try to answer these in your own words before revisiting the lessons. (The graded versions are in the course, with explanations.)', 'small'), bullets([p for l in m['lessons'] for p in l['prompts']])]
        st += [P('Module reflection', 'h1'), P(m['reflection'])]
        build(f'dunia-yetu-module-{k}-revision.pdf', f'Module {k} revision sheet: {m["title"]}', st)

    # 3. Glossary
    terms = {}
    for m in mods:
        for l in m['lessons']:
            for t in l['definitions']:
                terms.setdefault(t['term'], t['meaning'])
        for t in m['keyTerms']:
            terms.setdefault(t['term'], t['meaning'])
    rows = [['Term', 'Meaning']] + [[k, terms[k]] for k in sorted(terms, key=str.lower)]
    build('dunia-yetu-glossary.pdf', 'Scientific glossary', [P(f'{len(terms)} terms defined in the course, in alphabetical order.', 'small'), table(rows, [48 * mm, 122 * mm])])

    # 4. Quick reference
    st = [P('The electromagnetic spectrum', 'h1'), table([['Region', 'Approximate wavelengths', 'Earth observation uses'],
        ['Visible', '380\u2013700 nm', 'True-colour images'], ['Near- and shortwave infrared', '0.7\u20133 \u00b5m', 'Vegetation, moisture, burned areas'],
        ['Thermal infrared', '8\u201315 \u00b5m (Earth science)', 'Surface temperature, heat, fires'], ['Microwave', '1 mm\u20131 m', 'Radar through cloud; rain; soil moisture']], [45 * mm, 45 * mm, 80 * mm])]
    st += [P('Common band combinations', 'h1'), table([['Combination (red, green, blue)', 'What you see'],
        ['Red, green, blue (true colour)', 'Close to natural vision'], ['Near-infrared, red, green (colour infrared)', 'Vegetation red; water dark; cities grey-blue'],
        ['Shortwave infrared, near-infrared, red (e.g. MODIS 7-2-1)', 'Vegetation bright green; water dark; bare ground tan to pink; cloud cyan']], [85 * mm, 85 * mm])]
    st += [P('NDVI', 'h1'), P('NDVI = (NIR \u2212 Red) \u00f7 (NIR + Red). Range \u22121 to +1. NASA: 0.1 and below, rock, sand or snow; 0.2\u20130.3, shrub and grassland; 0.6\u20130.8, temperate and tropical forest. Interpret with season, vegetation type, soil, clouds and ground checks.')]
    st += [P('Four kinds of resolution', 'h1'), table([['Resolution', 'Question', 'Examples'],
        ['Spatial', 'How small a feature can be seen?', 'Sentinel-2 10 m; Landsat 30 m; MODIS 250 m at best'], ['Spectral', 'How many bands, how narrow?', 'Sentinel-2 13 bands; Landsat 8\u20139 11 bands'],
        ['Temporal', 'How often?', 'Landsat 8+9 every 8 days; Sentinel-2 every 5 days at the equator'], ['Radiometric', 'How many brightness levels?', 'Landsat 8 12-bit (4,096); Landsat 9 14-bit (16,384)']], [30 * mm, 55 * mm, 85 * mm])]
    st += [P('Processing levels (NASA)', 'h1'), table([['Level', 'Meaning'], ['0', 'Unprocessed instrument data'], ['1A / 1B', 'Annotated / calibrated, located data in sensor units'],
        ['2', 'Derived variables at original resolution'], ['3', 'Variables resampled onto uniform grids'], ['4', 'Model output or analyses of lower-level data']], [25 * mm, 145 * mm])]
    st += [P('Passive and active', 'h1'), P('Passive optical: reflected sunlight; needs daylight and clear skies. Passive thermal: emitted heat; works at night; blocked by cloud. Active radar: sends microwaves; works day and night through cloud.')]
    build('dunia-yetu-quick-reference.pdf', 'Earth observation quick-reference sheet', st)

    # 5. Imagery interpretation guide
    st = [P('Six questions before interpreting any image', 'h1'), bullets(['Place: where, and which way is north?', 'Date and season: when was it taken?', 'Instrument and satellite: what measured it?', 'Image type: true colour, false colour, or a measurement product?', 'Legend: what do the colours mean?', 'Source and credit: who produced it, and can you check it?'])]
    st += [P('Then separate three kinds of statement', 'h1'), table([['Statement', 'Example'], ['Observation', 'A dark band of water fills the valley on 15 November 2023.'], ['Interpretation', 'The river flooded the town and farms.'], ['Cause', 'Needs more evidence: rainfall records, river gauges, reports.']], [40 * mm, 130 * mm])]
    st += [P('Worked examples from the course', 'h1'), bullets([
        'Lake Chad, 1973 and 2017 (Landsat false colour): vegetation red, water blue; open water retreated from the northern basin; images show extent, not depth or cause.',
        'Nile Delta, 17 January 2024 (MODIS true colour and 7-2-1): farmland bright green in false colour; cloud cyan; 250 m pixels cannot show individual fields.',
        'Kafue Flats, April 2023 and 2024 (MODIS and VIIRS): the green floodplain band largely disappeared; different instruments, so compare cautiously.',
        'Night lights, East Africa 2016: bright cities; most rural homes with electricity are too dim to see; combine with official statistics.'])]
    st += [P('Common pitfalls', 'h1'), bullets(['Comparing different seasons.', 'Reading a colour without its legend.', 'Treating one image as a trend.', 'Ignoring clouds, haze or mixed pixels.', 'Presenting correlation as causation.'])]
    build('dunia-yetu-imagery-interpretation-guide.pdf', 'Satellite imagery interpretation guide', st)

    # 6. Resource directory
    st = [table([['Resource', 'What it offers', 'Getting started'],
        ['NASA Worldview \u2014 worldview.earthdata.nasa.gov', 'Daily global images; layers for rainfall, fires, night lights, vegetation; comparison tools', 'No account needed to browse. Use place search, the timeline, Add Layers and Start Comparison.'],
        ['Copernicus Data Space Ecosystem \u2014 dataspace.copernicus.eu', 'Free Sentinel-1 radar and Sentinel-2 images (10\u201320 m)', 'Explore in the Copernicus Browser straight away; a free account adds options.'],
        ['NASA Earthdata \u2014 earthdata.nasa.gov', 'NASA data files for deeper analysis', 'More technical; try after Worldview.'],
        ['Digital Earth Africa \u2014 digitalearthafrica.org', 'Free satellite data prepared for Africa', 'See its website for tools and training.'],
        ['NASA Earth Observatory \u2014 earthobservatory.nasa.gov', 'Explained images of real events, including African case studies', 'Search by country or topic.'],
        ['NASA GPM \u2014 gpm.nasa.gov', 'Rain and snow from space; IMERG estimates', 'Start with the IMERG pages.'],
        ['USGS Landsat \u2014 usgs.gov/landsat-missions', 'Landsat missions, bands and processing', 'Read the band designations FAQ.']], [55 * mm, 60 * mm, 55 * mm])]
    st += [P('All are free to use. Credit the provider as it requests. Listing here does not imply any partnership with or endorsement by these organisations.', 'small')]
    build('dunia-yetu-resource-directory.pdf', 'Open Earth observation resource directory', st)

    # 7. Observation worksheet (printable)
    st = [P('Name a general area only \u2014 never an exact home address. Keep observations separate from interpretations.', 'small')]
    for label in ['1. Area (general)', '2. Research question', '3. Data source(s) and why', '4. Observation periods and dates', '5. Observations (with dates)', '6. Alternative explanations', '7. Uncertainty and limitations', '8. Further evidence needed and next steps']:
        st += [KeepTogether([P(label, 'h2'), lines(4 if label[0] in '568' else 3)])]
    build('dunia-yetu-observation-worksheet.pdf', 'Community observation worksheet', st)

    # 8. Final project workbook
    st = [P(caps['intro']), P('Choose a pathway', 'h1')] + [P(f'{p["title"]}: {p["description"]}') for p in caps['pathways']]
    st += [P('Supplied case study (Pathway B)', 'h1'), P('Use the images in Module 4, Lesson 4.2, with the facts and limitations given there:'), bullets([
        'Winam Gulf, Lake Victoria, Kenya: Landsat 8 images of 8 May 2013 and 27 May 2021; record lake height of 1,137.29 m on 19 May 2021 from radar altimetry (NASA Earth Observatory).',
        'Manguo Wetland, Limuru, Kenya: HLS 30 m images of 28 December 2024 and 3 December 2025; mapped in OpenStreetMap at about 1.105\u00b0 S, 36.633\u00b0 E. No boundary, area or trend has been verified: do not invent one.'])]
    st += [P('Project title', 'h2'), lines(1)]
    for s_ in caps['sections']:
        st += [KeepTogether([P(s_['title'], 'h2'), P(s_['prompt'], 'small'), lines(5 if s_['id'] in ('observations', 'alternatives', 'limitations', 'selfassessment') else 3)])]
    build('dunia-yetu-final-project-workbook.pdf', 'Final project workbook: My Community from Space', st)

    # 9. Rubric
    rows = [['Criterion', 'Points', 'What a strong project shows', 'My score']] + [[r['title'], str(r['points']), r['description'], ''] for r in caps['rubric']] + [['Total', '100', '', '']]
    st = [P('Assess your project yourself. A total of 70 or more shows you have met the course\u2019s expectations. Nobody else reviews or scores your project.'), table(rows, [38 * mm, 15 * mm, 92 * mm, 25 * mm])]
    build('dunia-yetu-final-project-rubric.pdf', 'Final project rubric: My Community from Space', st)

    # 10. Bibliography
    rows = [['Ref.', 'Source', 'Link and access']] + [[s_['key'], f'{s_["publisher"]}. {s_["title"]}. {s_["year"]}.', f'{s_["url"]} (checked {s_["verifiedOn"]}; {s_["verified"]})' + (f' Licence: {s_["licence"]}' if s_.get('licence') else '')] for s_ in d['sources']]
    st = [P('Every source used in Dunia Yetu. \u201cretrieved\u201d: read from the source; \u201ccrosscheck\u201d: wording checked against a reproduction because the publisher\u2019s page refused automated reading; \u201creference\u201d: cited only, no fact relies on it. Organisations are cited as sources of information only.', 'small'), table(rows, [14 * mm, 80 * mm, 76 * mm])]
    build('dunia-yetu-bibliography.pdf', 'Complete scientific bibliography', st)

if __name__ == '__main__':
    main(sys.argv[1])
