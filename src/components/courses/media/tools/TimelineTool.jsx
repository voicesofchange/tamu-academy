import React, { useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { ToolFrame, textSmall, INK, GOLD, CORAL } from './fields';
import { button, row, TEAL } from '@/components/courses/template/interactive/ui';

// Every entry restates Modules 3 and 4 of the course, with the course's own
// evidence label. Dates are those the course gives.
const UI_TEXT = {
  eyebrow: 'Explore: an annotated timeline',
  heading: 'From alliance to Kibwezi, 1890–1892',
  intro: 'Each event is labelled as the course labels its evidence. Filter by label to see how much of the story rests on the written record, and where it is contested or carried by oral tradition.',
  all: 'All events', documented: 'Documented', contested: 'Contested', tradition: 'Tradition',
  showing: 'Showing {n} of {total} events.',
  e1d: 'October 1890', e1t: 'Captain Frederick Lugard reaches Dagoretti on his way to Uganda for the IBEAC. Waiyaki receives him, makes blood brotherhood with him, and helps choose a site for a company fort, the first north of Machakos.',
  e2d: 'October 1890', e2t: 'Family accounts reported in the Kenyan press give the terms: food would be supplied on payment, not on demand, and neither side would harm the other. Wambui Otieno adds that no land was to be taken.',
  e3d: '1890', e3t: 'Many historians and the Waiyaki family argue that allowing the fort was understood as a conditional, tenant-like permission, not a sale or surrender of land. Company records treated it as a lasting grant.',
  e4d: '1 November 1890', e4t: 'Lugard leaves for Uganda, leaving George Wilson in charge. He never returns to manage the relationship he created.',
  e5d: '1891', e5t: 'Caravan porters and garrison soldiers take crops, livestock and women. Even Lugard later blames the falling-out on undisciplined caravans robbing crops.',
  e6d: 'Early 1891', e6t: 'Wilson, short of ammunition and without reinforcements, withdraws at night; the Kikuyu then loot and burn the fort.',
  e7d: 'Late 1891 or April 1892', e7t: 'Major Eric Smith builds Fort Smith at Ndumbuini, Kabete, overlooking Waiyaki’s village. W.J. Purkiss later commands it.',
  e8d: '1892', e8t: 'Armed porters sent by Purkiss under Maktubu to collect food at Githunguri are killed. Popular accounts blame the porters’ pillaging; Muriuki links the killing to a private dowry or debt dispute and finds that Waiyaki did not order it.',
  e9d: 'July–August 1892', e9t: 'J.R.L. Macdonald’s railway survey caravan joins Purkiss in a punitive expedition and villages are burned. The force returns to Fort Smith on 14 August.',
  e10d: 'August 1892', e10t: 'Two versions of the confrontation at Fort Smith: the colonial account says Waiyaki attacked Purkiss with a sword and was wounded in the head; the Kikuyu and family account says he came to protest the raids, was refused entry, forced his way in and was beaten.',
  e11d: '16 August 1892', e11t: 'Waiyaki is arrested, held overnight in the fort square, tried in a makeshift company court and sentenced to deportation.',
  e12d: '17 August 1892', e12t: 'He is marched toward the coast.',
  e13d: '6 September 1892', e13t: 'Waiyaki dies at Kibwezi, in today’s Makueni County, while a prisoner of the company. The family dates his death to 6 September 1892. What happened to his body remains the most contested question in his story (Module 4).',
  places: 'Places in this story, as the course describes them',
  p1: 'Dagoretti and Kabete: the southern Kikuyu frontier, on the western edge of present-day Nairobi, where Waiyaki lived and traded.',
  p2: 'Ndumbuini, Kabete: the site of Fort Smith, gazetted a national monument in 2005.',
  p3: 'Machakos: the course records that the fort Waiyaki helped site at Dagoretti was the first north of Machakos.',
  p4: 'Githunguri: where the porters were killed; Waiyaki was related to its people by marriage.',
  p5: 'Kibwezi, in today’s Makueni County: where Waiyaki died.',
  note: 'All text restates Modules 3 and 4 of this course, with the course’s own evidence labels. The map tool for this module shows the places whose present-day locations two independent sources confirm.',
};
const EVENTS = [['e1', 'documented'], ['e2', 'tradition'], ['e3', 'contested'], ['e4', 'documented'], ['e5', 'documented'], ['e6', 'documented'], ['e7', 'documented'], ['e8', 'contested'], ['e9', 'documented'], ['e10', 'contested'], ['e11', 'documented'], ['e12', 'documented'], ['e13', 'documented']];
const COLOR = { documented: TEAL, contested: CORAL, tradition: GOLD };

export default function TimelineTool() {
  const { content: c } = useTranslatedContent('tool-waiyaki-timeline', UI_TEXT);
  const [filter, setFilter] = useState('all');
  const shown = EVENTS.filter(([, l]) => filter === 'all' || l === filter);
  return (
    <ToolFrame eyebrowText={c.eyebrow} heading={c.heading} intro={c.intro} note={c.note}>
      <div role="group" aria-label={c.heading} style={{ ...row, marginBottom: '0.7rem' }}>
        {['all', 'documented', 'contested', 'tradition'].map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} style={button(filter === f)} onClick={() => setFilter(f)}>{c[f]}</button>
        ))}
      </div>
      <p className="font-body" aria-live="polite" style={{ ...textSmall, margin: '0 0 0.5rem' }}>{fillTemplate(c.showing, { n: shown.length, total: EVENTS.length })}</p>
      <ol style={{ listStyle: 'none', margin: 0, padding: 0, borderLeft: '2px solid rgba(232,184,91,0.4)' }}>
        {shown.map(([k, l]) => (
          <li key={k} style={{ position: 'relative', padding: '0 0 0.9rem 1.1rem' }}>
            <span aria-hidden="true" style={{ position: 'absolute', left: '-7px', top: '0.35rem', width: '12px', height: '12px', borderRadius: '50%', background: COLOR[l] }} />
            <p className="font-body" style={{ margin: 0, color: INK, fontWeight: 600, fontSize: '0.9rem' }}>{c[`${k}d`]} <span style={{ color: COLOR[l], fontSize: 'max(0.72rem, var(--tamu-text-floor, 0px))', letterSpacing: '0.08em', textTransform: 'uppercase', marginLeft: '0.4rem' }}>{c[l]}</span></p>
            <p className="font-body" style={{ margin: '0.15rem 0 0', color: 'rgba(243,234,216,0.82)', fontSize: '0.88rem', lineHeight: 1.65 }}>{c[`${k}t`]}</p>
          </li>
        ))}
      </ol>
      <h4 className="font-body" style={{ color: INK, fontSize: '0.92rem', margin: '0.6rem 0 0.3rem' }}>{c.places}</h4>
      <ul className="font-body" style={{ ...textSmall, paddingLeft: '1.1rem', margin: 0 }}>
        {['p1', 'p2', 'p3', 'p4', 'p5'].map((p) => <li key={p} style={{ marginBottom: '0.2rem' }}>{c[p]}</li>)}
      </ul>
    </ToolFrame>
  );
}
