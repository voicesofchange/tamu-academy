import React, { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { Avatar } from './MemberCard';
import { callConnections } from './connections-api';
import { useConnectionsText } from './connections-text';

const CONTENT = {
  activateHeading: 'Create Your Connections Profile',
  activateIntro: 'Your Connections profile is separate from your learner account and entirely optional. Only signed-in Connections members can see it, and your email address and account details are never shown.',
  editHeading: 'My Profile',
  editIntro: 'This is what other members see. Your email address and account details always stay private.',
  displayName: 'Name shown to members',
  photo: 'Profile photo (optional)',
  photoHint: 'JPG, PNG or WebP, up to 2 MB.',
  photoUploading: 'Uploading photo…',
  photoTooLarge: 'Please choose an image smaller than 2 MB.',
  photoFailed: 'The photo could not be uploaded. You can continue without one.',
  removePhoto: 'Remove photo',
  bio: 'Short biography',
  country: 'Country',
  languages: 'Preferred languages',
  interests: 'Interests',
  knowledgeAreas: 'Areas of knowledge',
  skills: 'Skills',
  listHint: 'Separate items with commas.',
  experience: 'Professional or lived experience',
  exploring: 'What I am currently exploring or hoping to learn',
  canShare: 'What I can share with others',
  openToHeading: 'I am open to',
  openToHint: 'Choose any. You can take part in several ways with one profile.',
  visibility: 'Profile visibility',
  visibilityMembers: 'Visible to Connections members',
  visibilityHidden: 'Hidden from the directory (only my connections can see it)',
  principlesHeading: 'Community Principles',
  principles1: 'Ubuntu guides this community: everyone has something to learn and something to share.',
  principles2: 'Treat every member with dignity and respect, whatever their country, background or experience.',
  principles3: 'Keep personal contact details private until you choose to share them, and never pressure anyone to share theirs.',
  principles4: 'Guides share their own knowledge and experience. They are not verified experts unless their profile says "Verified guide".',
  principles5: 'Report anything unsafe. Administrators review reports and may suspend accounts.',
  confirmAdult: 'I confirm that I am 18 years of age or older.',
  acceptPrinciples: 'I have read and accept the community principles.',
  activate: 'Activate My Profile',
  save: 'Save Profile',
  saving: 'Saving…',
  saved: 'Your profile has been saved.',
  pausedNotice: 'Your profile is paused: you are hidden from the directory and cannot send new requests. Your connections and messages stay available.',
  pause: 'Pause My Profile',
  resume: 'Resume My Profile',
  deleteHeading: 'Delete My Connections Profile',
  deleteText: 'This removes your Connections profile and closes your open requests and connections. Your learner account, courses and certificates are not affected.',
  deleteButton: 'Delete My Connections Profile',
  deleteConfirm: 'Delete your Connections profile? This cannot be undone.',
  deleted: 'Your Connections profile has been deleted.',
  blockedHeading: 'Blocked Members',
  blockedNone: 'You have not blocked anyone.',
  unblock: 'Unblock',
  unblockLabel: 'Unblock {name}',
  previewTitle: 'Preview',
};

const toList = (text) => String(text || '').split(',').map((s) => s.trim()).filter(Boolean);
const fromList = (list) => (list || []).join(', ');

export default function ProfileSection({ profile, onProfileChange }) {
  const { content: c } = useTranslatedContent('connections-profile', CONTENT);
  const { common, errorText } = useConnectionsText();
  const [form, setForm] = useState(() => formFrom(profile));
  const [confirmAdult, setConfirmAdult] = useState(false);
  const [acceptPrinciples, setAcceptPrinciples] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);
  const [photoState, setPhotoState] = useState('');
  const [blocked, setBlocked] = useState([]);

  useEffect(() => { setForm(formFrom(profile)); }, [profile]);
  useEffect(() => {
    if (!profile) return;
    callConnections('listBlocks').then((r) => setBlocked(r.blocked || [])).catch(() => {});
  }, [profile]);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const toggleOpen = (key) => setForm((f) => ({ ...f, openTo: f.openTo.includes(key) ? f.openTo.filter((x) => x !== key) : [...f.openTo, key] }));

  const uploadPhoto = async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { setPhotoState(c.photoTooLarge); return; }
    setPhotoState(c.photoUploading);
    try {
      const res = await base44.integrations.Core.UploadFile({ file });
      setForm((f) => ({ ...f, photoUrl: res.file_url }));
      setPhotoState('');
    } catch (_) {
      setPhotoState(c.photoFailed);
    }
  };

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    try {
      const payload = {
        displayName: form.displayName, photoUrl: form.photoUrl, bio: form.bio, country: form.country,
        languages: toList(form.languages), interests: toList(form.interests), knowledgeAreas: toList(form.knowledgeAreas),
        skills: toList(form.skills), experience: form.experience, exploring: form.exploring, canShare: form.canShare,
        openTo: form.openTo, visibility: form.visibility,
      };
      const res = await callConnections('saveProfile', profile ? { profile: payload } : { profile: payload, confirmAdult, acceptPrinciples });
      onProfileChange(res.profile);
      setMessage({ ok: true, text: c.saved });
    } catch (err) {
      setMessage({ ok: false, text: errorText(err) });
    } finally {
      setBusy(false);
    }
  };

  const setPaused = async (paused) => {
    try {
      const res = await callConnections('setPaused', { paused });
      onProfileChange(res.profile);
    } catch (err) { setMessage({ ok: false, text: errorText(err) }); }
  };

  const remove = async () => {
    // eslint-disable-next-line no-alert
    if (!window.confirm(c.deleteConfirm)) return;
    try {
      await callConnections('deleteProfile');
      onProfileChange(null);
      setMessage({ ok: true, text: c.deleted });
    } catch (err) { setMessage({ ok: false, text: errorText(err) }); }
  };

  const unblock = async (memberId) => {
    try {
      await callConnections('unblock', { memberId });
      setBlocked((list) => list.filter((b) => b.memberId !== memberId));
    } catch (err) { setMessage({ ok: false, text: errorText(err) }); }
  };

  const textField = (key, label, { area = false, hint = '', required = false, max } = {}) => (
    <div className="tc-field">
      <label htmlFor={`tc-p-${key}`} className="tc-label">{label}</label>
      {area
        ? <textarea id={`tc-p-${key}`} className="tc-input" value={form[key]} onChange={set(key)} maxLength={max} aria-describedby={hint ? `tc-p-${key}-hint` : undefined} />
        : <input id={`tc-p-${key}`} className="tc-input" value={form[key]} onChange={set(key)} required={required} maxLength={max} aria-describedby={hint ? `tc-p-${key}-hint` : undefined} />}
      {hint && <span id={`tc-p-${key}-hint`} className="tc-hint">{hint}</span>}
    </div>
  );

  return (
    <section aria-labelledby="tc-profile-heading" className="tc-stack">
      <div>
        <h2 id="tc-profile-heading" className="tc-h2 font-heading">{profile ? c.editHeading : c.activateHeading}</h2>
        <p className="tc-p">{profile ? c.editIntro : c.activateIntro}</p>
      </div>
      {profile && profile.status === 'paused' && <p className="tc-notice">{c.pausedNotice}</p>}

      <form onSubmit={save} className="tc-card" noValidate={false}>
        <div className="tc-row" style={{ marginBottom: '1rem' }}>
          <Avatar member={{ displayName: form.displayName || '?', photoUrl: form.photoUrl }} large />
          <div className="tc-field" style={{ margin: 0, flex: 1, minWidth: '200px' }}>
            <label htmlFor="tc-p-photo" className="tc-label">{c.photo}</label>
            <input id="tc-p-photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={uploadPhoto} className="tc-muted" aria-describedby="tc-p-photo-hint" />
            <span id="tc-p-photo-hint" className="tc-hint">{c.photoHint}</span>
            {photoState && <span className="tc-hint" role="status">{photoState}</span>}
            {form.photoUrl && <button type="button" className="tc-link" style={{ alignSelf: 'flex-start' }} onClick={() => setForm((f) => ({ ...f, photoUrl: '' }))}>{c.removePhoto}</button>}
          </div>
        </div>
        {textField('displayName', c.displayName, { required: true, max: 80 })}
        {textField('bio', c.bio, { area: true, max: 600 })}
        <div className="tc-filters">
          {textField('country', c.country, { max: 80 })}
          {textField('languages', c.languages, { hint: c.listHint })}
        </div>
        {textField('interests', c.interests, { hint: c.listHint })}
        {textField('knowledgeAreas', c.knowledgeAreas, { hint: c.listHint })}
        {textField('skills', c.skills, { hint: c.listHint })}
        {textField('experience', c.experience, { area: true, max: 800 })}
        {textField('exploring', c.exploring, { area: true, max: 800 })}
        {textField('canShare', c.canShare, { area: true, max: 800 })}

        <fieldset style={{ border: 0, padding: 0, margin: '0 0 1rem' }}>
          <legend className="tc-label" style={{ marginBottom: '0.35rem' }}>{c.openToHeading}</legend>
          <p className="tc-hint" style={{ margin: '0 0 0.6rem' }}>{c.openToHint}</p>
          {Object.keys(common.openTo || {}).map((key) => (
            <label key={key} className="tc-check">
              <input type="checkbox" checked={form.openTo.includes(key)} onChange={() => toggleOpen(key)} />
              <span>{common.openTo[key]}</span>
            </label>
          ))}
        </fieldset>

        <div className="tc-field">
          <label htmlFor="tc-p-visibility" className="tc-label">{c.visibility}</label>
          <select id="tc-p-visibility" className="tc-input" value={form.visibility} onChange={set('visibility')}>
            <option value="members">{c.visibilityMembers}</option>
            <option value="hidden">{c.visibilityHidden}</option>
          </select>
        </div>

        {!profile && (
          <div className="tc-card" style={{ marginBottom: '1rem' }}>
            <h3 className="tc-h3 font-heading">{c.principlesHeading}</h3>
            <ul className="tc-p" style={{ paddingLeft: '1.2rem' }}>
              {[c.principles1, c.principles2, c.principles3, c.principles4, c.principles5].map((p) => <li key={p}>{p}</li>)}
            </ul>
            <label className="tc-check"><input type="checkbox" checked={confirmAdult} onChange={(e) => setConfirmAdult(e.target.checked)} required /> <span>{c.confirmAdult}</span></label>
            <label className="tc-check"><input type="checkbox" checked={acceptPrinciples} onChange={(e) => setAcceptPrinciples(e.target.checked)} required /> <span>{c.acceptPrinciples}</span></label>
          </div>
        )}

        {message && <p className={`tc-notice${message.ok ? '' : ' is-error'}`} role={message.ok ? 'status' : 'alert'}>{message.text}</p>}
        <div className="tc-row" style={{ marginTop: '1rem' }}>
          <button type="submit" className="tc-btn" disabled={busy || (!profile && (!confirmAdult || !acceptPrinciples))}>
            {busy ? c.saving : profile ? c.save : c.activate}
          </button>
        </div>
      </form>

      {profile && (
        <>
          <div className="tc-card">
            <div className="tc-row">
              {profile.status === 'paused'
                ? <button type="button" className="tc-btn is-ghost" onClick={() => setPaused(false)}>{c.resume}</button>
                : <button type="button" className="tc-btn is-ghost" onClick={() => setPaused(true)}>{c.pause}</button>}
            </div>
          </div>
          <div className="tc-card">
            <h3 className="tc-h3 font-heading">{c.blockedHeading}</h3>
            {blocked.length === 0 ? <p className="tc-muted">{c.blockedNone}</p> : (
              <ul className="tc-list">
                {blocked.map((b) => (
                  <li key={b.memberId} className="tc-between">
                    <span>{b.displayName}</span>
                    <button type="button" className="tc-link" onClick={() => unblock(b.memberId)} aria-label={fillTemplate(c.unblockLabel, { name: b.displayName })}>{c.unblock}</button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="tc-card">
            <h3 className="tc-h3 font-heading">{c.deleteHeading}</h3>
            <p className="tc-muted">{c.deleteText}</p>
            <button type="button" className="tc-btn is-danger" onClick={remove}>{c.deleteButton}</button>
          </div>
        </>
      )}
    </section>
  );
}

function formFrom(profile) {
  const p = profile || {};
  return {
    displayName: p.displayName || '', photoUrl: p.photoUrl || '', bio: p.bio || '', country: p.country || '',
    languages: fromList(p.languages), interests: fromList(p.interests), knowledgeAreas: fromList(p.knowledgeAreas),
    skills: fromList(p.skills), experience: p.experience || '', exploring: p.exploring || '', canShare: p.canShare || '',
    openTo: p.openTo || ['general'], visibility: p.visibility || 'members',
  };
}
