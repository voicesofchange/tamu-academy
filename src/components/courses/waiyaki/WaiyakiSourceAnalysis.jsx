import React, { useState } from 'react';
import WaiyakiEvidenceLabel from '@/components/courses/waiyaki/WaiyakiEvidenceLabel';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';

// Visible text on this screen, translated with the rest of the page.
const UI_TEXT = {
  strength: 'Strength',
  weakness: 'Weakness',
  askOfEverySource: 'Ask of every source',
  youHaveWorkedThroughThis: 'You have worked through this source analysis.',
  myReadingOfTheEvidence: 'My reading of the evidence',
  whichSourceDidYouFind: 'Which source did you find more useful here, and what is it unable to tell you?',
  whatYouWriteHereStays: 'What you write here stays on this page and is not stored on the platform. Mark this exercise complete in the completion requirements below when you have worked through it.',
};

const bodyText = {
  color: 'rgba(243,234,216,0.82)',
  fontSize: '1rem',
  lineHeight: 1.85,
  fontWeight: 300,
};

/**
 * WaiyakiSourceAnalysis — the module's source-analysis exercise: the two kinds
 * of source, what each can and cannot tell us, and the questions to ask of
 * every source.
 *
 * The learner writes their own reading of the evidence in a private space.
 * The writing stays on the page and is not stored on the platform; working
 * through the exercise is marked complete from the module's completion
 * requirements, exactly as every other Tamu Academy course does it.
 */
export default function WaiyakiSourceAnalysis({ analysis, acknowledged, canSave }) {
  const { content: uiText } = useTranslatedContent('ui-components-courses-waiyaki-waiyakisourceanalysis', UI_TEXT);
  const [notes, setNotes] = useState('');
  if (!analysis) return null;

  return (
    <div>
      {analysis.intro && (
        <p
          className="font-body"
          style={{ ...bodyText, color: 'rgba(243,234,216,0.68)', fontStyle: 'italic' }}
        >
          {analysis.intro}
        </p>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.25rem',
          margin: '1.5rem 0 2rem',
        }}
      >
        {analysis.lenses.map((lens) => (
          <div
            key={lens.heading}
            style={{
              padding: '1.4rem 1.6rem',
              border: '1px solid rgba(232,184,91,0.22)',
              borderRadius: '4px',
              backgroundColor: 'rgba(243,234,216,0.015)',
            }}
          >
            <h3
              className="font-heading"
              style={{ color: '#f8f0df', fontSize: '1.15rem', fontWeight: 400, margin: '0 0 1rem' }}
            >
              {lens.heading}
            </h3>
            {lens.paragraphs.map((paragraph, i) => (
              <p key={i} className="font-body" style={{ ...bodyText, fontSize: '0.94rem' }}>
                {paragraph.label && <WaiyakiEvidenceLabel label={paragraph.label} />}
                {paragraph.text}
              </p>
            ))}
            <dl style={{ margin: '1.25rem 0 0' }}>
              <div style={{ marginBottom: '0.6rem' }}>
                <dt
                  className="font-body"
                  style={{
                    color: '#8fc3a4',
                    fontSize: 'max(0.6rem, var(--tamu-text-floor, 0px))',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    fontWeight: 600,
                    marginBottom: '0.2rem',
                  }}
                >
                  {uiText.strength}
                </dt>
                <dd className="font-body" style={{ ...bodyText, fontSize: '0.92rem', margin: 0 }}>
                  {lens.strength}
                </dd>
              </div>
              <div>
                <dt
                  className="font-body"
                  style={{
                    color: '#e8955c',
                    fontSize: 'max(0.6rem, var(--tamu-text-floor, 0px))',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    fontWeight: 600,
                    marginBottom: '0.2rem',
                  }}
                >
                  {uiText.weakness}
                </dt>
                <dd className="font-body" style={{ ...bodyText, fontSize: '0.92rem', margin: 0 }}>
                  {lens.weakness}
                </dd>
              </div>
            </dl>
          </div>
        ))}
      </div>

      {analysis.questions && analysis.questions.length > 0 && (
        <div style={{ marginBottom: '2rem' }}>
          <h3
            className="font-body"
            style={{
              color: '#e8b85b',
              fontSize: 'max(0.66rem, var(--tamu-text-floor, 0px))',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              fontWeight: 600,
              margin: '0 0 0.9rem',
            }}
          >
            {uiText.askOfEverySource}
          </h3>
          <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {analysis.questions.map((item, i) => (
              <li
                key={item.question}
                style={{
                  display: 'flex',
                  gap: '0.9rem',
                  padding: '0.8rem 0',
                  borderTop: '1px solid rgba(232,184,91,0.16)',
                }}
              >
                <span
                  className="font-body"
                  aria-hidden="true"
                  style={{
                    color: '#d99b37',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    minWidth: '1.4rem',
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>
                  <span
                    className="font-body"
                    style={{ color: '#f8f0df', fontWeight: 500, fontSize: '0.95rem', display: 'block' }}
                  >
                    {item.question}
                  </span>
                  <span
                    className="font-body"
                    style={{ ...bodyText, fontSize: '0.92rem', display: 'block', margin: 0 }}
                  >
                    {item.example}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {acknowledged ? (
        <div
          style={{
            padding: '1.1rem 1.4rem',
            border: '1px solid rgba(232,184,91,0.35)',
            borderRadius: '4px',
            backgroundColor: 'rgba(232,184,91,0.04)',
          }}
        >
          <p className="font-body" style={{ ...bodyText, fontSize: '0.92rem', margin: 0, color: '#e8b85b' }}>
            {uiText.youHaveWorkedThroughThis}
          </p>
        </div>
      ) : (
        canSave && (
          <div
            style={{
              padding: '1.4rem 1.6rem',
              border: '1px dashed rgba(232,184,91,0.25)',
              borderRadius: '4px',
              backgroundColor: 'rgba(243,234,216,0.015)',
            }}
          >
            <label
              htmlFor="waiyaki-source-notes"
              className="font-body"
              style={{
                display: 'block',
                color: '#e8b85b',
                fontSize: 'max(0.62rem, var(--tamu-text-floor, 0px))',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                fontWeight: 600,
                marginBottom: '0.6rem',
              }}
            >
              {uiText.myReadingOfTheEvidence}
            </label>
            <textarea
              id="waiyaki-source-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={5}
              placeholder={uiText.whichSourceDidYouFind}
              className="font-body"
              style={{
                width: '100%',
                boxSizing: 'border-box',
                backgroundColor: 'rgba(20,14,10,0.55)',
                border: '1px solid rgba(232,184,91,0.25)',
                borderRadius: '3px',
                color: '#f8f0df',
                fontSize: '0.95rem',
                lineHeight: 1.8,
                fontWeight: 300,
                padding: '0.9rem 1rem',
                resize: 'vertical',
                marginBottom: '0.9rem',
              }}
            />
            <p
              className="font-body"
              style={{
                ...bodyText,
                fontSize: '0.8rem',
                color: 'rgba(243,234,216,0.5)',
                margin: 0,
              }}
            >
              {uiText.whatYouWriteHereStays}
            </p>
          </div>
        )
      )}
    </div>
  );
}