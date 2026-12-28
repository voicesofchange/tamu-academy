import React, { useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { ToolFrame, Result, textSmall, INK, GOLD } from './fields';
import EducationalNotice from '@/components/courses/media/EducationalNotice';
import { button, row, TEAL, MUTED, FAINT, CORAL } from '@/components/courses/template/interactive/ui';

// All wording restates Module 5 of the course (sections 1, 7 and 8).
const UI_TEXT = {
  eyebrow: 'Explore: care pathways and roles',
  educationalTitle: 'For educational purposes only',
  educationalNotice: 'This explorer shares general educational information from Module 5. It is not medical, psychological, spiritual or traditional medicine advice, and it does not diagnose, treat, or replace professional care or emergency support. If someone is in immediate danger, use the established local emergency and safeguarding pathway.',
  heading: 'More than one doorway to care',
  intro: 'A care pathway is the sequence of people, places, explanations, and decisions through which someone seeks support. Choose a pathway type, then look at what each role may and must not do, and at the steps of a warm referral.',
  pathways: 'Pathway types',
  sequential: 'Sequential', concurrent: 'Concurrent', disconnected: 'Parallel but disconnected', coordinated: 'Coordinated',
  sequentialText: 'A person tries one support, then another.',
  concurrentText: 'A person uses several supports at the same time.',
  disconnectedText: 'Several providers are involved but do not know what the others are doing.',
  coordinatedText: 'Distinct providers communicate with consent, understand their roles, refer, and follow up.',
  person: 'Person', faith: 'Faith or spiritual leader', traditional: 'Traditional practitioner', clinician: 'Clinician', advisor: 'Youth or lived experience advisor',
  diagramLabel: '{type} pathway: {text}',
  ask: 'Using more than one support is not automatically safe or unsafe. Ask: What does each support actually do? What evidence and risks apply? Is participation voluntary? Is the support accessible and respectful? Does the pathway protect timely access to appropriate care?',
  roles: 'Clear roles make respect possible',
  may: 'May', mustNot: 'Must not',
  faithMay: 'Offer voluntary spiritual care, belonging, practical support, education, recognition, and referral.',
  faithNot: 'Claim clinical diagnosis or treatment without the required qualification and scope.',
  traditionalMay: 'Provide a defined cultural or traditional practice, transparent product information, recognition, and referral.',
  traditionalNot: 'Use coercion, abuse, secret medicine combinations, or delay necessary care.',
  clinicianMay: 'Assess, treat, review medicines, plan safety, and refer within professional scope.',
  clinicianNot: 'Ridicule beliefs, require cultural abandonment, or claim that professional care is culturally neutral.',
  advisorMay: 'Guide governance, language, access, accountability, and evaluation.',
  advisorNot: 'Become an unpaid substitute for clinical, safeguarding, or emergency staff.',
  several: 'When one person holds several identities, the active role, duty, confidentiality rule, and scope must be stated.',
  referral: 'A warm referral should',
  r1: 'Recognize a need or request beyond the current role.', r2: 'Explain the concern and options in clear language.', r3: 'Ask what support the person prefers.',
  r4: 'Obtain consent for coordination.', r5: 'Identify an available and accessible destination.', r6: 'Make the connection through a named contact, appointment, transport, or accompanied handoff when wanted.',
  r7: 'Share only necessary information.', r8: 'Follow up on whether the connection worked.', r9: 'Use the urgent response pathway immediately when delay creates danger.',
  checked: '{n} of 9 steps ticked for the fictional situation you are planning. Nothing is saved.',
  disclaimer: 'This course provides general educational information. It does not provide diagnosis, therapy, spiritual direction, traditional medicine advice, medical treatment, or emergency support. It does not decide whether any spiritual belief is true or false. If someone is in immediate danger, use the established local emergency and safeguarding pathway.',
};
const TYPES = ['sequential', 'concurrent', 'disconnected', 'coordinated'];
const ROLES = ['faith', 'traditional', 'clinician', 'advisor'];

function Diagram({ type, c }) {
  const W = 520; const H = 190; const P = { x: 70, y: 95 };
  const nodes = ROLES.map((r, i) => ({ r, x: 222 + (i % 2) * 196, y: 45 + Math.floor(i / 2) * 100 }));
  const lines = [];
  if (type === 'sequential') { lines.push([P, nodes[0], true]); lines.push([nodes[0], nodes[2], true]); }
  if (type === 'concurrent' || type === 'disconnected' || type === 'coordinated') nodes.forEach((nd) => lines.push([P, nd, false]));
  if (type === 'coordinated') { lines.push([nodes[0], nodes[1], false]); lines.push([nodes[0], nodes[2], false]); lines.push([nodes[1], nodes[3], false]); lines.push([nodes[2], nodes[3], false]); lines.push([nodes[1], nodes[2], false]); }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={fillTemplate(c.diagramLabel, { type: c[type], text: c[`${type}Text`] })} style={{ width: '100%', display: 'block', margin: '0.6rem 0' }}>
      {lines.map(([a, b, arrow], i) => (
        <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={type === 'disconnected' && a !== P ? FAINT : (a === P ? GOLD : TEAL)} strokeWidth="2.5" strokeDasharray={arrow ? '0' : (a === P ? '0' : '5 4')} style={{ transition: 'all 0.3s' }} />
      ))}
      <circle cx={P.x} cy={P.y} r="30" fill={GOLD} />
      <text x={P.x} y={P.y + 4} fill="#24150f" fontSize="12" textAnchor="middle" fontWeight="600">{c.person}</text>
      {nodes.map((nd) => (
        <g key={nd.r}>
          <rect x={nd.x - 96} y={nd.y - 20} width="192" height="40" rx="6" fill="#2f1d15" stroke={type === 'disconnected' ? CORAL : TEAL} strokeWidth="1.5" />
          <text x={nd.x} y={nd.y + 4} fill={INK} fontSize="10.5" textAnchor="middle" textLength={c[nd.r].length > 30 ? 180 : undefined} lengthAdjust="spacingAndGlyphs">{c[nd.r]}</text>
        </g>
      ))}
    </svg>
  );
}

export default function CarePathwayTool() {
  const { content: c } = useTranslatedContent('tool-care-pathway', UI_TEXT);
  const [type, setType] = useState('coordinated');
  const [steps, setSteps] = useState(() => new Set());
  const toggle = (k) => { const s = new Set(steps); if (s.has(k)) s.delete(k); else s.add(k); setSteps(s); };
  return (
    <ToolFrame eyebrowText={c.eyebrow} heading={c.heading} intro={c.intro} note={c.disclaimer}>
      <EducationalNotice title={c.educationalTitle} text={c.educationalNotice} />
      <div role="group" aria-label={c.pathways} style={row}>
        {TYPES.map((t) => <button key={t} type="button" aria-pressed={type === t} style={button(type === t)} onClick={() => setType(t)}>{c[t]}</button>)}
      </div>
      <Diagram type={type} c={c} />
      <Result><p style={{ margin: 0 }}><strong>{c[type]}.</strong> {c[`${type}Text`]}</p><p style={{ margin: '0.3rem 0 0' }}>{c.ask}</p></Result>
      <h4 className="font-body" style={{ color: INK, fontSize: '0.95rem', margin: '1rem 0 0.4rem' }}>{c.roles}</h4>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 230px), 1fr))', gap: '0.6rem' }}>
        {ROLES.map((r) => (
          <div key={r} style={{ border: '1px solid rgba(243,234,216,0.15)', borderRadius: '4px', padding: '0.6rem 0.75rem' }}>
            <p className="font-body" style={{ margin: 0, color: INK, fontWeight: 600, fontSize: '0.88rem' }}>{c[r]}</p>
            <p className="font-body" style={{ ...textSmall, margin: '0.3rem 0 0' }}><span style={{ color: TEAL, fontWeight: 600 }}>{c.may}:</span> {c[`${r}May`]}</p>
            <p className="font-body" style={{ ...textSmall, margin: '0.3rem 0 0' }}><span style={{ color: CORAL, fontWeight: 600 }}>{c.mustNot}:</span> {c[`${r}Not`]}</p>
          </div>
        ))}
      </div>
      <p className="font-body" style={{ ...textSmall, color: MUTED }}>{c.several}</p>
      <fieldset style={{ border: 0, padding: 0, margin: '0.8rem 0 0' }}>
        <legend className="font-body" style={{ color: INK, fontSize: '0.95rem', fontWeight: 600, marginBottom: '0.3rem' }}>{c.referral}</legend>
        {['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8', 'r9'].map((k) => (
          <label key={k} className="font-body" style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', color: 'rgba(243,234,216,0.85)', fontSize: '0.88rem', margin: '0.25rem 0', cursor: 'pointer' }}>
            <input type="checkbox" checked={steps.has(k)} onChange={() => toggle(k)} style={{ marginTop: '0.3rem', accentColor: GOLD, minWidth: '16px', minHeight: '16px' }} />
            <span>{c[k]}</span>
          </label>
        ))}
        <p className="font-body" aria-live="polite" style={textSmall}>{fillTemplate(c.checked, { n: steps.size })}</p>
      </fieldset>
    </ToolFrame>
  );
}
