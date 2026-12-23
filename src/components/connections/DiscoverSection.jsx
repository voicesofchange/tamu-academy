import React, { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import MemberCard from './MemberCard';
import { callConnections } from './connections-api';
import { useConnectionsText } from './connections-text';

const CONTENT = {
  heading: 'Discover Members',
  intro: 'Find people who share your interests, or who know something you want to learn. Everyone has something to learn and something to share.',
  searchLabel: 'Search members',
  searchPlaceholder: 'Search by name, interest, skill or experience',
  interestLabel: 'Interest or area of knowledge',
  skillLabel: 'Skill',
  countryLabel: 'Country',
  anyCountry: 'Any country',
  languageLabel: 'Language',
  openToLabel: 'Open to',
  anything: 'Anything',
  searchButton: 'Search',
  clearFilters: 'Clear filters',
  loading: 'Loading members…',
  resultsOne: '1 member found',
  resultsMany: '{count} members found',
  none: 'No members match these filters yet. Try fewer filters or another word.',
  more: 'Show more members',
};

const EMPTY = { q: '', interest: '', skill: '', country: '', language: '', openTo: '' };

/**
 * The member directory with simple search and filters. `fixedOpenTo` pins the
 * "open to" filter (used by the Thinking Partners and Guides tabs).
 */
export default function DiscoverSection({ fixedOpenTo = '', heading = '', intro = '' }) {
  const { content: c } = useTranslatedContent('connections-discover', CONTENT);
  const { common, errorText } = useConnectionsText();
  const [draft, setDraft] = useState(EMPTY);
  const [filters, setFilters] = useState(EMPTY);
  const [state, setState] = useState({ loading: true, members: [], total: 0, countries: [], error: null });

  const load = async (f, offset = 0) => {
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const res = await callConnections('directory', { ...f, openTo: fixedOpenTo || f.openTo, offset });
      setState((s) => ({
        loading: false,
        error: null,
        total: res.total || 0,
        countries: res.countries || [],
        members: offset ? [...s.members, ...(res.members || [])] : res.members || [],
      }));
    } catch (e) {
      setState((s) => ({ ...s, loading: false, error: e }));
    }
  };

  useEffect(() => { load(filters); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [filters, fixedOpenTo]);

  const set = (key) => (e) => setDraft((d) => ({ ...d, [key]: e.target.value }));
  const submit = (e) => { e.preventDefault(); setFilters(draft); };
  const clear = () => { setDraft(EMPTY); setFilters(EMPTY); };

  return (
    <section aria-labelledby="tc-discover-heading">
      <h2 id="tc-discover-heading" className="tc-h2 font-heading">{heading || c.heading}</h2>
      <p className="tc-p">{intro || c.intro}</p>
      <form onSubmit={submit} role="search" aria-label={c.searchLabel}>
        <div className="tc-field">
          <label htmlFor="tc-q" className="tc-label">{c.searchLabel}</label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input id="tc-q" className="tc-input" type="search" value={draft.q} onChange={set('q')} placeholder={c.searchPlaceholder} />
            <button type="submit" className="tc-btn"><Search size={16} aria-hidden="true" /> {c.searchButton}</button>
          </div>
        </div>
        <div className="tc-filters">
          <div className="tc-field" style={{ margin: 0 }}>
            <label htmlFor="tc-interest" className="tc-label">{c.interestLabel}</label>
            <input id="tc-interest" className="tc-input" value={draft.interest} onChange={set('interest')} />
          </div>
          <div className="tc-field" style={{ margin: 0 }}>
            <label htmlFor="tc-skill" className="tc-label">{c.skillLabel}</label>
            <input id="tc-skill" className="tc-input" value={draft.skill} onChange={set('skill')} />
          </div>
          <div className="tc-field" style={{ margin: 0 }}>
            <label htmlFor="tc-country" className="tc-label">{c.countryLabel}</label>
            <select id="tc-country" className="tc-input" value={draft.country} onChange={set('country')}>
              <option value="">{c.anyCountry}</option>
              {state.countries.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </div>
          <div className="tc-field" style={{ margin: 0 }}>
            <label htmlFor="tc-language" className="tc-label">{c.languageLabel}</label>
            <input id="tc-language" className="tc-input" value={draft.language} onChange={set('language')} />
          </div>
          {!fixedOpenTo && (
            <div className="tc-field" style={{ margin: 0 }}>
              <label htmlFor="tc-open" className="tc-label">{c.openToLabel}</label>
              <select id="tc-open" className="tc-input" value={draft.openTo} onChange={set('openTo')}>
                <option value="">{c.anything}</option>
                {Object.keys(common.openTo || {}).map((k) => <option key={k} value={k}>{common.openTo[k]}</option>)}
              </select>
            </div>
          )}
        </div>
        <div className="tc-row" style={{ marginBottom: '1.25rem' }}>
          <button type="submit" className="tc-btn is-ghost">{c.searchButton}</button>
          <button type="button" className="tc-link" onClick={clear}>{c.clearFilters}</button>
        </div>
      </form>

      <p className="tc-muted" aria-live="polite">
        {state.loading ? c.loading : state.total === 1 ? c.resultsOne : fillTemplate(c.resultsMany, { count: state.total })}
      </p>
      {state.error && <p className="tc-notice is-error" role="alert">{errorText(state.error)}</p>}
      {!state.loading && !state.error && state.members.length === 0 && <p className="tc-p">{c.none}</p>}
      {state.members.length > 0 && (
        <ul className="tc-grid" aria-label={heading || c.heading}>
          {state.members.map((m) => <li key={m.memberId}><MemberCard member={m} /></li>)}
        </ul>
      )}
      {state.members.length < state.total && !state.loading && (
        <div style={{ marginTop: '1.25rem' }}>
          <button type="button" className="tc-btn is-ghost" onClick={() => load(filters, state.members.length)}>{c.more}</button>
        </div>
      )}
    </section>
  );
}
