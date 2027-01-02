import React, { useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { stepAnchorId } from '@/components/courses/player/step-anchors';
import InteractiveBlock, { INTERACTIVE_KEYS } from '@/components/courses/template/interactive/InteractiveBlock';
import ChartGuide from '@/components/courses/template/ChartGuide';

const bodyText = { color: 'rgba(243,234,216,0.78)', fontSize: '0.97rem', lineHeight: 1.85, fontWeight: 300 };
const eyebrow = { display: 'block', color: '#e8b85b', fontSize: 'max(0.6rem, var(--tamu-text-floor, 0px))', letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.5rem' };
const panel = { marginTop: '1.25rem', padding: '1.1rem 1.35rem', border: '1px solid rgba(232,184,91,0.28)', borderRadius: '4px', background: 'rgba(232,184,91,0.05)' };
const subHeading = { color: '#f8f0df', fontSize: '1.05rem', fontWeight: 500, margin: '1.5rem 0 0.75rem' };
const summaryStyle = { cursor: 'pointer', color: '#e8b85b', fontSize: '0.86rem', fontWeight: 500 };

// Visible labels around the lesson content, translated with the page.
const LABELS = {
  lessonLabel: 'Lesson {n}',
  lessonOfTotal: 'Lesson {n} of {total}',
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
  chartLabel: 'Chart',
  diagramLabel: 'Diagram',
  stepOf: 'Step {n} of {total}',
  optionalMedia: 'Optional video',
  mediaNote: 'Optional. The written lesson covers everything you need, so you can skip this.',
  loadVideo: 'Load the video',
  watchOnSite: 'Watch on the original site',
  readTranscript: 'Read the transcript',
  duration: 'Length: {time}',
  videoLesson: 'Video lesson',
  videoNote: 'Narrated video with English captions and a full transcript. The written lesson covers the same ideas.',
  playVideo: 'Play the video ({time})',
  figureLabel: 'Illustration',
  openFullSize: 'Open the full-size image',
};

/** The block labels, translated: for components outside this file that render LessonBlock. */
export function useLessonBlockLabels() {
  return useTranslatedContent('template-lesson-blocks', LABELS).content;
}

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
 * A bar chart drawn with plain HTML and CSS: no chart library, no image, and
 * every value is printed as text so it reads aloud and survives low bandwidth.
 *   { caption, unit?, decimals?, bars: [{ label, value }], note? }
 * A unit of '%' is written without a space; `decimals` fixes the number of
 * decimal places (so 69.0% does not read as 69%).
 */
export function formatChartValue(value, chart) {
  const digits = Number.isInteger(chart.decimals) ? { minimumFractionDigits: chart.decimals, maximumFractionDigits: chart.decimals } : {};
  const number = value.toLocaleString('en-US', digits);
  if (!chart.unit) return number;
  return chart.unit === '%' ? `${number}%` : `${number} ${chart.unit}`;
}

function BarChart({ chart, labels }) {
  const bars = Array.isArray(chart.bars) ? chart.bars.filter((bar) => typeof bar.value === 'number') : [];
  if (bars.length === 0) return null;
  const max = Math.max(...bars.map((bar) => bar.value), 0) || 1;
  return (
    <figure style={{ margin: '1.25rem 0', padding: '1rem 1.1rem', border: '1px solid rgba(243,234,216,0.14)', borderRadius: '4px' }}>
      <span className="font-body" style={eyebrow}>{labels.chartLabel}</span>
      {chart.caption && (
        <figcaption className="font-body" style={{ ...bodyText, fontSize: '0.9rem', color: '#f8f0df', marginBottom: '0.85rem' }}>{chart.caption}</figcaption>
      )}
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '0.6rem' }}>
        {bars.map((bar, index) => (
          <li key={index} className="font-body" style={{ fontSize: '0.86rem', color: 'rgba(243,234,216,0.82)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.25rem' }}>
              <span>{bar.label}</span>
              <strong style={{ color: '#f8f0df', fontWeight: 500, whiteSpace: 'nowrap' }}>
                {formatChartValue(bar.value, chart)}
              </strong>
            </div>
            <div aria-hidden="true" style={{ height: '10px', background: 'rgba(243,234,216,0.08)', borderRadius: '2px' }}>
              <div style={{ width: `${Math.max(2, (bar.value / max) * 100)}%`, height: '100%', background: '#e8b85b', borderRadius: '2px' }} />
            </div>
          </li>
        ))}
      </ul>
      {chart.note && <p className="font-body" style={{ ...bodyText, fontSize: '0.82rem', color: 'rgba(243,234,216,0.62)', margin: '0.75rem 0 0' }}>{chart.note}</p>}
    </figure>
  );
}

/**
 * A process diagram: numbered steps joined by arrows, as an ordered list.
 *   { caption, steps: [{ title, text? }] }
 */
function FlowDiagram({ diagram, labels }) {
  const steps = Array.isArray(diagram.steps) ? diagram.steps : [];
  if (steps.length === 0) return null;
  return (
    <figure style={{ margin: '1.25rem 0', padding: '1rem 1.1rem', border: '1px solid rgba(243,234,216,0.14)', borderRadius: '4px' }}>
      <span className="font-body" style={eyebrow}>{labels.diagramLabel}</span>
      {diagram.caption && (
        <figcaption className="font-body" style={{ ...bodyText, fontSize: '0.9rem', color: '#f8f0df', marginBottom: '0.85rem' }}>{diagram.caption}</figcaption>
      )}
      <ol className="tpl-flow" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {steps.map((step, index) => (
          <li key={index} className="tpl-flow-step">
            <span className="sr-only">{fillTemplate(labels.stepOf, { n: index + 1, total: steps.length })}: </span>
            <span className="font-body" style={{ display: 'block', color: '#f8f0df', fontSize: '0.92rem', fontWeight: 500 }}>
              <span aria-hidden="true" style={{ color: '#e8b85b', marginRight: '0.4rem' }}>{index + 1}</span>{step.title}
            </span>
            {step.text && <span className="font-body" style={{ display: 'block', ...bodyText, fontSize: '0.84rem', lineHeight: 1.6, marginTop: '0.25rem' }}>{step.text}</span>}
          </li>
        ))}
      </ol>
      {diagram.note && <p className="font-body" style={{ ...bodyText, fontSize: '0.82rem', color: 'rgba(243,234,216,0.62)', margin: '0.75rem 0 0' }}>{diagram.note}</p>}
    </figure>
  );
}

const isHttps = (value) => typeof value === 'string' && /^https:\/\//.test(value);
// Media files served by the site itself (public/media/…).
const isHosted = (value) => typeof value === 'string' && /^\/media\/[a-z0-9/_.-]+$/i.test(value);

/**
 * A narrated video hosted with the site: nothing downloads until the learner
 * presses play (the poster is a small still image), spoken audio never
 * autoplays, English captions are on by default, and the full transcript is
 * one click away.
 */
function HostedVideo({ media, labels }) {
  const [open, setOpen] = useState(false);
  return (
    <aside style={{ ...panel, borderColor: 'rgba(243,234,216,0.2)', background: 'rgba(243,234,216,0.03)', margin: '0 0 1.5rem' }}>
      <span className="font-body" style={eyebrow}>{labels.videoLesson}</span>
      {media.title && <p className="font-body" style={{ color: '#f8f0df', fontWeight: 500, margin: '0 0 0.35rem' }}>{media.title}</p>}
      <p className="font-body" style={{ ...bodyText, fontSize: '0.86rem', margin: '0 0 0.75rem' }}>
        {labels.videoNote}{media.duration ? ` ${fillTemplate(labels.duration, { time: media.duration })}` : ''}
      </p>
      {open ? (
        <video
          controls
          autoPlay
          preload="metadata"
          playsInline
          poster={isHosted(media.poster) ? media.poster : undefined}
          style={{ width: '100%', aspectRatio: '16 / 9', background: '#000', borderRadius: '4px', marginBottom: '0.75rem' }}
          aria-label={media.title}
        >
          <source src={media.src} type="video/mp4" />
          {isHosted(media.captions) && <track kind="captions" src={media.captions} srcLang="en" label="English" default />}
        </video>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="font-body"
          style={{ display: 'block', width: '100%', padding: 0, border: '1px solid rgba(232,184,91,0.45)', borderRadius: '4px', background: '#000', cursor: 'pointer', marginBottom: '0.75rem', position: 'relative' }}
        >
          {isHosted(media.poster) && <img src={media.poster} alt="" loading="lazy" style={{ display: 'block', width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', opacity: 0.75, borderRadius: '4px' }} />}
          <span style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', background: '#e8b85b', color: '#24150f', borderRadius: '999px', padding: '0.65rem 1.2rem', fontWeight: 600, fontSize: '0.9rem', whiteSpace: 'nowrap' }}>
            <span aria-hidden="true">{'\u25B6'} </span>{fillTemplate(labels.playVideo, { time: media.duration || '' })}
          </span>
        </button>
      )}
      {media.transcript && (
        <details>
          <summary className="font-body" style={summaryStyle}>{labels.readTranscript}</summary>
          <p className="font-body" style={{ ...bodyText, margin: '0.6rem 0 0', whiteSpace: 'pre-line' }}>{media.transcript}</p>
        </details>
      )}
    </aside>
  );
}

/**
 * A lesson's optional media slot. It renders nothing unless the lesson's
 * `media` carries a real https address, so a lesson without media never shows
 * an empty or broken player. An embedded video loads only when the learner
 * asks for it, to spare limited connections; the written lesson always covers
 * the same ground.
 *   media: { mediaType: 'video', title, embedUrl?, watchUrl?, duration?, transcript? }
 */
export function LessonMedia({ media, labels }) {
  const [loaded, setLoaded] = useState(false);
  if (media && isHosted(media.src)) return <HostedVideo media={media} labels={labels} />;
  if (!media || (!isHttps(media.embedUrl) && !isHttps(media.watchUrl))) return null;
  return (
    <aside style={{ ...panel, borderColor: 'rgba(243,234,216,0.2)', background: 'rgba(243,234,216,0.03)', margin: '0 0 1.5rem' }}>
      <span className="font-body" style={eyebrow}>{labels.optionalMedia}</span>
      {media.title && <p className="font-body" style={{ color: '#f8f0df', fontWeight: 500, margin: '0 0 0.35rem' }}>{media.title}</p>}
      <p className="font-body" style={{ ...bodyText, fontSize: '0.86rem', margin: '0 0 0.75rem' }}>
        {labels.mediaNote}{media.duration ? ` ${fillTemplate(labels.duration, { time: media.duration })}` : ''}
      </p>
      {isHttps(media.embedUrl) && (loaded ? (
        <div style={{ position: 'relative', paddingTop: '56.25%', marginBottom: '0.75rem' }}>
          <iframe
            src={media.embedUrl}
            title={media.title || labels.optionalMedia}
            loading="lazy"
            allow="encrypted-media; picture-in-picture"
            allowFullScreen
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: '4px' }}
          />
        </div>
      ) : (
        <button type="button" onClick={() => setLoaded(true)} className="font-body" style={{ ...summaryStyle, background: 'transparent', border: '1px solid rgba(232,184,91,0.45)', borderRadius: '2px', padding: '0.45rem 0.9rem', marginBottom: '0.75rem' }}>
          {labels.loadVideo}
        </button>
      ))}
      {isHttps(media.watchUrl) && (
        <p className="font-body" style={{ margin: '0 0 0.5rem' }}>
          <a href={media.watchUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#e8b85b', fontSize: '0.86rem', textDecoration: 'underline', textUnderlineOffset: '3px' }}>{labels.watchOnSite}</a>
        </p>
      )}
      {media.transcript && (
        <details>
          <summary className="font-body" style={summaryStyle}>{labels.readTranscript}</summary>
          <p className="font-body" style={{ ...bodyText, margin: '0.6rem 0 0', whiteSpace: 'pre-line' }}>{media.transcript}</p>
        </details>
      )}
    </aside>
  );
}

/**
 * An original illustration hosted with the site, with its text alternative.
 * It loads lazily and opens at full size in a new tab for small screens.
 *   figure: { src: '/media/…png', alt, caption?, width?, height? } (pixel size, to reserve space)
 */
function LessonFigure({ figure, labels }) {
  if (!isHosted(figure.src)) return null;
  return (
    <figure style={{ margin: '1.25rem 0' }}>
      <a href={figure.src} target="_blank" rel="noopener noreferrer" aria-label={`${labels.openFullSize}: ${figure.alt}`}>
        <img src={figure.src} alt={figure.alt} loading="lazy" width={figure.width || 1600} height={figure.height || 900}
          style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '4px', border: '1px solid rgba(243,234,216,0.12)' }} />
      </a>
      <figcaption className="font-body" style={{ ...bodyText, fontSize: '0.82rem', marginTop: '0.4rem' }}>
        {figure.caption ? `${figure.caption} ` : ''}<a href={figure.src} target="_blank" rel="noopener noreferrer" style={{ color: '#e8b85b', textDecoration: 'underline', textUnderlineOffset: '3px' }}>{labels.openFullSize}</a>
      </figcaption>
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
 *   { chart: { caption, unit?, bars: [{ label, value }], note? } }  a bar chart
 *   { diagram: { caption, steps: [{ title, text? }], note? } }      a process diagram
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
      {block.figure && <LessonFigure figure={block.figure} labels={labels} />}
      {block.chartGuide && <ChartGuide guide={block.chartGuide} />}
      {INTERACTIVE_KEYS.some((k) => block[k]) && <InteractiveBlock block={block} />}
      {block.chart && <BarChart chart={block.chart} labels={labels} />}
      {block.diagram && <FlowDiagram diagram={block.diagram} labels={labels} />}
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
  if (!Array.isArray(lessons) || lessons.length === 0) return null;
  return lessons.map((lesson, index) => <LessonArticle key={index} lesson={lesson} index={index} />);
}

/**
 * One structured lesson: number, title, time, objectives, the optional media
 * slot, its teaching blocks, its check and its key takeaway.
 *
 * `check` replaces the lesson's own check: the lesson pager passes the graded
 * questions here. Without it, a lesson's `check` is shown as a self-check
 * whose answer the learner reveals (lessons written before graded questions).
 * `headingLevel` lets the pager make the lesson title the page's main heading.
 */
export function LessonArticle({ lesson, index, check = undefined, total = undefined, headingLevel = 'h3' }) {
  const { content: labels } = useTranslatedContent('template-lesson-blocks', LABELS);
  const Heading = headingLevel;
  return (
    <article id={lessonAnchorId(index)} className="workbook-block" style={{ marginBottom: '2.75rem', scrollMarginTop: '120px' }}>
      <span className="font-body" style={eyebrow}>
        {total ? fillTemplate(labels.lessonOfTotal, { n: index + 1, total }) : fillTemplate(labels.lessonLabel, { n: index + 1 })}
      </span>
      <Heading className="font-heading" style={{ color: '#f8f0df', fontSize: 'clamp(1.2rem, 2.5vw, 1.55rem)', fontWeight: 400, margin: '0 0 0.4rem' }}>
        {lesson.title}
      </Heading>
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
      <LessonMedia media={lesson.media} labels={labels} />
      {(lesson.blocks || []).map((block, blockIndex) => <LessonBlock key={blockIndex} block={block} labels={labels} />)}
      {check || (lesson.check && (
        <aside style={panel}>
          <span className="font-body" style={eyebrow}>{labels.learningCheck}</span>
          <p className="font-body" style={{ ...bodyText, margin: '0 0 0.6rem' }}>{lesson.check.question}</p>
          <details>
            <summary className="font-body" style={summaryStyle}>{labels.showAnswer}</summary>
            <p className="font-body" style={{ ...bodyText, margin: '0.6rem 0 0' }}>{lesson.check.answer}</p>
          </details>
        </aside>
      ))}
      {lesson.takeaway && (
        <p className="font-body" style={{ ...bodyText, margin: '1.25rem 0 0', paddingLeft: '0.9rem', borderLeft: '3px solid #e8b85b' }}>
          <strong style={{ color: '#f8f0df', fontWeight: 500 }}>{labels.keyTakeaway}: </strong>{lesson.takeaway}
        </p>
      )}
    </article>
  );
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
