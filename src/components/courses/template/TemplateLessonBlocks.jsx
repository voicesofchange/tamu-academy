import React from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { stepAnchorId } from '@/components/courses/player/step-anchors';

const bodyText = { color: 'rgba(243,234,216,0.78)', fontSize: '0.97rem', lineHeight: 1.85, fontWeight: 300 };
const eyebrow = { display: 'block', color: '#e8b85b', fontSize: '0.6rem', letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.5rem' };
const panel = { marginTop: '1.25rem', padding: '1.1rem 1.35rem', border: '1px solid rgba(232,184,91,0.28)', borderRadius: '4px', background: 'rgba(232,184,91,0.05)' };
const subHeading = { color: '#f8f0df', fontSize: '1.05rem', fontWeight: 500, margin: '1.5rem 0 0.75rem' };
const summaryStyle = { cursor: 'pointer', color: '#e8b85b', fontSize: '0.86rem', fontWeight: 500 };

// Visible labels around the lesson content, translated with the page.
const LABELS = {
  lessonLabel: 'Lesson {n}',
  estimatedTime: 'Estimated time: {time}',
  objectives: 'By the end of this lesson you will be able to',
  workedExample: 'Worked example',
  learningCheck: 'Learning check',
  showAnswer: 'Show the answer',
  keyTakeaway: 'Key takeaway',
  answerGuidance: 'Answer guidance',
  showAnswerGuidance: 'Show the answer guidance',
  answerGuidanceNote: 'Try the exercise yourself first, then compare your work with this guidance.',
  downloads: 'Downloads',
  tableScrollHint: 'On a small screen, scroll the table sideways to see every column.',
};

/** The anchor id of one lesson, shared with the course player's outline. */
export function lessonAnchorId(index) {
  return stepAnchorId(`lesson-${index + 1}`);
}

function Paragraphs({ items }) {
  return (items || []).map((text, index) => (
    <p key={index} className="font-body" style={{ ...bodyText, marginBottom: '1rem' }}>{text}</p>
  ));
}

function DataTable({ table, labels }) {
  const columns = table.columns || [];
  const cells = table.cells || [];
  return (
    <figure style={{ margin: '1.25rem 0' }}>
      {table.caption && (
        <figcaption className="font-body" style={{ ...bodyText, fontSize: '0.86rem', color: 'rgba(243,234,216,0.7)', marginBottom: '0.5rem' }}>
          {table.caption}
        </figcaption>
      )}
      <div style={{ overflowX: 'auto', border: '1px solid rgba(243,234,216,0.14)', borderRadius: '4px' }} role="region" aria-label={table.caption || labels.tableScrollHint} tabIndex={0}>
        <table className="font-body" style={{ borderCollapse: 'collapse', width: '100%', minWidth: columns.length > 4 ? '560px' : undefined, fontSize: '0.86rem' }}>
          <thead>
            <tr>
              {columns.map((column, index) => (
                <th key={index} scope="col" style={{ textAlign: 'left', padding: '0.55rem 0.75rem', color: '#f8f0df', fontWeight: 500, background: 'rgba(232,184,91,0.08)', borderBottom: '1px solid rgba(243,234,216,0.14)' }}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {cells.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => {
                  const Cell = cellIndex === 0 && table.rowHeaders ? 'th' : 'td';
                  return (
                    <Cell
                      key={cellIndex}
                      scope={Cell === 'th' ? 'row' : undefined}
                      style={{ textAlign: 'left', padding: '0.5rem 0.75rem', color: 'rgba(243,234,216,0.82)', fontWeight: Cell === 'th' ? 500 : 300, borderTop: rowIndex ? '1px solid rgba(243,234,216,0.08)' : undefined, verticalAlign: 'top' }}
                    >
                      {cell}
                    </Cell>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note && (
        <p className="font-body" style={{ ...bodyText, fontSize: '0.82rem', color: 'rgba(243,234,216,0.62)', margin: '0.5rem 0 0' }}>{table.note}</p>
      )}
    </figure>
  );
}

/**
 * One block of a lesson. A block's kind is read from the field it carries, so
 * no type value ever passes through translation:
 *   { heading?, paragraphs }            text
 *   { heading?, intro?, list, ordered? } a bulleted or numbered list
 *   { definitions: [{ term, meaning }] } terminology
 *   { table: { caption, columns, cells, rowHeaders?, note? } }
 *   { example: { title, paragraphs?, steps?, result? } }   a worked example
 *   { callout: { label, text } }        a highlighted note
 */
export function LessonBlock({ block, labels }) {
  return (
    <div>
      {block.heading && <h4 className="font-body" style={subHeading}>{block.heading}</h4>}
      {block.intro && <p className="font-body" style={{ ...bodyText, marginBottom: '0.75rem' }}>{block.intro}</p>}
      {block.paragraphs && <Paragraphs items={block.paragraphs} />}
      {Array.isArray(block.list) && (() => {
        const List = block.ordered ? 'ol' : 'ul';
        return (
          <List className="font-body" style={{ ...bodyText, margin: '0 0 1rem', paddingLeft: '1.25rem' }}>
            {block.list.map((item, index) => <li key={index} style={{ marginBottom: '0.45rem' }}>{item}</li>)}
          </List>
        );
      })()}
      {Array.isArray(block.definitions) && (
        <dl style={{ margin: '0 0 1rem' }}>
          {block.definitions.map((entry, index) => (
            <div key={index} style={{ marginBottom: '0.75rem' }}>
              <dt className="font-body" style={{ color: '#f8f0df', fontSize: '0.94rem', fontWeight: 500 }}>{entry.term}</dt>
              <dd className="font-body" style={{ ...bodyText, margin: '0.15rem 0 0' }}>{entry.meaning}</dd>
            </div>
          ))}
        </dl>
      )}
      {block.table && <DataTable table={block.table} labels={labels} />}
      {block.example && (
        <aside style={{ ...panel, borderColor: 'rgba(243,234,216,0.2)', background: 'rgba(243,234,216,0.03)', margin: '1.25rem 0' }}>
          <span className="font-body" style={eyebrow}>{labels.workedExample}</span>
          {block.example.title && <p className="font-body" style={{ color: '#f8f0df', fontWeight: 500, margin: '0 0 0.6rem' }}>{block.example.title}</p>}
          <Paragraphs items={block.example.paragraphs} />
          {Array.isArray(block.example.steps) && (
            <ol className="font-body" style={{ ...bodyText, margin: '0 0 0.75rem', paddingLeft: '1.25rem' }}>
              {block.example.steps.map((step, index) => <li key={index} style={{ marginBottom: '0.4rem' }}>{step}</li>)}
            </ol>
          )}
          {block.example.table && <DataTable table={block.example.table} labels={labels} />}
          {block.example.result && <p className="font-body" style={{ ...bodyText, color: '#f8f0df', margin: 0 }}>{block.example.result}</p>}
        </aside>
      )}
      {block.callout && (
        <aside style={{ ...panel, margin: '1.25rem 0' }}>
          {block.callout.label && <span className="font-body" style={eyebrow}>{block.callout.label}</span>}
          <p className="font-body" style={{ ...bodyText, margin: 0 }}>{block.callout.text}</p>
        </aside>
      )}
    </div>
  );
}

/**
 * The structured lessons of a module: each with its number, time, objectives,
 * teaching blocks, a short learning check whose answer the learner can reveal,
 * and its key takeaway. Learning checks are self-checks and are not graded;
 * the module's knowledge check is graded on the server.
 */
export default function TemplateLessonBlocks({ lessons }) {
  const { content: labels } = useTranslatedContent('template-lesson-blocks', LABELS);
  if (!Array.isArray(lessons) || lessons.length === 0) return null;
  return lessons.map((lesson, index) => (
    <article key={index} id={lessonAnchorId(index)} className="workbook-block" style={{ marginBottom: '2.75rem', scrollMarginTop: '120px' }}>
      <span className="font-body" style={eyebrow}>{fillTemplate(labels.lessonLabel, { n: index + 1 })}</span>
      <h3 className="font-heading" style={{ color: '#f8f0df', fontSize: 'clamp(1.2rem, 2.5vw, 1.55rem)', fontWeight: 400, margin: '0 0 0.4rem' }}>
        {lesson.title}
      </h3>
      {lesson.estimatedTime && (
        <p className="font-body" style={{ ...bodyText, fontSize: '0.82rem', color: 'rgba(243,234,216,0.62)', margin: '0 0 1rem' }}>
          {fillTemplate(labels.estimatedTime, { time: lesson.estimatedTime })}
        </p>
      )}
      {Array.isArray(lesson.objectives) && lesson.objectives.length > 0 && (
        <div style={{ marginBottom: '1.25rem' }}>
          <p className="font-body" style={{ ...bodyText, color: '#f8f0df', margin: '0 0 0.4rem' }}>{labels.objectives}</p>
          <ul className="font-body" style={{ ...bodyText, margin: 0, paddingLeft: '1.25rem' }}>
            {lesson.objectives.map((objective, objectiveIndex) => <li key={objectiveIndex}>{objective}</li>)}
          </ul>
        </div>
      )}
      {(lesson.blocks || []).map((block, blockIndex) => <LessonBlock key={blockIndex} block={block} labels={labels} />)}
      {lesson.check && (
        <aside style={panel}>
          <span className="font-body" style={eyebrow}>{labels.learningCheck}</span>
          <p className="font-body" style={{ ...bodyText, margin: '0 0 0.6rem' }}>{lesson.check.question}</p>
          <details>
            <summary className="font-body" style={summaryStyle}>{labels.showAnswer}</summary>
            <p className="font-body" style={{ ...bodyText, margin: '0.6rem 0 0' }}>{lesson.check.answer}</p>
          </details>
        </aside>
      )}
      {lesson.takeaway && (
        <p className="font-body" style={{ ...bodyText, margin: '1.25rem 0 0', paddingLeft: '0.9rem', borderLeft: '3px solid #e8b85b' }}>
          <strong style={{ color: '#f8f0df', fontWeight: 500 }}>{labels.keyTakeaway}: </strong>{lesson.takeaway}
        </p>
      )}
    </article>
  ));
}

/** An exercise's worked answers, closed until the learner opens them. */
export function AnswerGuidance({ solution }) {
  const { content: labels } = useTranslatedContent('template-lesson-blocks', LABELS);
  if (!solution) return null;
  return (
    <details style={{ ...panel, marginTop: '1.5rem' }}>
      <summary className="font-body" style={summaryStyle}>{labels.showAnswerGuidance}</summary>
      <p className="font-body" style={{ ...bodyText, fontSize: '0.86rem', color: 'rgba(243,234,216,0.62)', margin: '0.75rem 0 1rem' }}>{labels.answerGuidanceNote}</p>
      {(solution.blocks || []).map((block, index) => <LessonBlock key={index} block={block} labels={labels} />)}
    </details>
  );
}

/** The module's downloadable files: fictional datasets, worksheets and templates. */
export function ModuleDownloads({ resources }) {
  const { content: labels } = useTranslatedContent('template-lesson-blocks', LABELS);
  if (!Array.isArray(resources) || resources.length === 0) return null;
  return (
    <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '0.85rem' }} aria-label={labels.downloads}>
      {resources.map((resource, index) => (
        <li key={index} style={{ padding: '0.9rem 1.1rem', border: '1px solid rgba(243,234,216,0.14)', borderRadius: '4px' }}>
          <a href={resource.href} download className="font-body" style={{ color: '#e8b85b', fontSize: '0.94rem', textDecoration: 'underline', textUnderlineOffset: '3px', wordBreak: 'break-word' }}>
            {resource.title}
          </a>
          {resource.format && <span className="font-body" style={{ ...bodyText, fontSize: '0.78rem', marginLeft: '0.5rem' }}>({resource.format})</span>}
          {resource.description && <p className="font-body" style={{ ...bodyText, fontSize: '0.88rem', margin: '0.35rem 0 0' }}>{resource.description}</p>}
        </li>
      ))}
    </ul>
  );
}
