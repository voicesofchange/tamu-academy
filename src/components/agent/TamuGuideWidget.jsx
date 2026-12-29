import React, { useEffect, useRef, useState, useCallback } from 'react';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { canViewInDevelopment } from '@/lib/module-access';
import MessageBubble from './MessageBubble';
import { MessageCircle, X, Trash2, Send, Sparkles } from 'lucide-react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';

// Visible text on this screen, translated with the rest of the page.
const UI_TEXT = {
  askTheTamuGuide: 'Ask the Tamu Guide',
  tamuLearningGuideChat: 'Tamu Learning Guide chat',
  clearConversationAndStartA: 'Clear conversation and start a new one',
  clearConversation: 'Clear conversation',
  closeChat: 'Close chat',
  close: 'Close',
  askAQuestion: 'Ask a question…',
  typeAMessageToThe: 'Type a message to the Tamu Learning Guide',
  sendMessage: 'Send message',
  courseNavigatorAndLearnerSupport: 'Course navigator and learner support',
  tamuguidewidgetInitError: '[TamuGuideWidget] init error',
  tamuguidewidgetSendError: '[TamuGuideWidget] send error',
};

const AGENT_NAME = 'tamu_learning_guide';

const GREETING =
  "Hello! I'm the Tamu Learning Guide. I can help you explore our courses, understand how the platform works, find learning resources, or determine where to continue. What would you like help with?";

const SUGGESTED_QUESTIONS = [
  'Which course is right for me?',
  'What courses are currently available?',
  'How do I start a course?',
  'How do I resume my progress?',
  'Where can I find learning resources?',
  'How do certificates work?',
];

const PRIVACY_NOTICE =
  'Please do not share private reflections, assessment answers, medical information, passwords, or personal stories in this chat.';

/** @type {import('react').CSSProperties} */

const BTN_STYLE = {
  position: 'fixed',
  // Clear of the navigation bar and cut-outs in a full-screen app (0 in a browser).
  right: 'calc(clamp(1rem, 3vw, 2rem) + env(safe-area-inset-right, 0px))',
  // Also clear of the bottom tab bar on phones (--tamu-tabbar-offset is 0 elsewhere).
  bottom: 'calc(clamp(1rem, 3vw, 2rem) + env(safe-area-inset-bottom, 0px) + var(--tamu-tabbar-offset, 0px))',
  zIndex: 60,
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.5rem',
  backgroundColor: '#e8b85b',
  color: '#24150f',
  border: 'none',
  borderRadius: '999px',
  padding: '0.7rem 1.2rem',
  fontFamily: "'DM Sans', sans-serif",
  fontSize: '0.78rem',
  letterSpacing: '0.04em',
  fontWeight: 600,
  cursor: 'pointer',
  boxShadow: '0 4px 18px rgba(0,0,0,0.35)',
};

/** @type {import('react').CSSProperties} */

const OVERLAY = {
  position: 'fixed',
  inset: 0,
  zIndex: 70,
  backgroundColor: 'rgba(10,7,5,0.55)',
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'flex-end',
  padding: 'clamp(0.75rem, 3vw, 2rem)',
  paddingTop: 'calc(clamp(0.75rem, 3vw, 2rem) + env(safe-area-inset-top, 0px))',
  paddingRight: 'calc(clamp(0.75rem, 3vw, 2rem) + env(safe-area-inset-right, 0px))',
  paddingBottom: 'calc(clamp(0.75rem, 3vw, 2rem) + env(safe-area-inset-bottom, 0px) + var(--tamu-tabbar-offset, 0px))',
  paddingLeft: 'calc(clamp(0.75rem, 3vw, 2rem) + env(safe-area-inset-left, 0px))',
};

/** @type {import('react').CSSProperties} */

const PANEL = {
  width: 'min(420px, 100vw)',
  maxWidth: '100%',
  height: 'min(620px, 80vh)',
  backgroundColor: '#24150f',
  border: '1px solid rgba(232,184,91,0.3)',
  borderRadius: '10px',
  display: 'flex',
  flexDirection: 'column',
  boxShadow: '0 12px 40px rgba(0,0,0,0.5)',
  overflow: 'hidden',
};

const HEADER = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '0.85rem 1rem',
  borderBottom: '1px solid rgba(232,184,91,0.18)',
  flexShrink: 0,
};

// The suggested questions, in the reader's language.
const SUGGESTED_TEXT = { questions: SUGGESTED_QUESTIONS };

export default function TamuGuideWidget() {
  const { content: suggestedText } = useTranslatedContent('tamu-guide-suggested-questions', SUGGESTED_TEXT);
  const { content: uiText } = useTranslatedContent('ui-components-agent-tamuguidewidget', UI_TEXT);
  const { isAuthenticated, user } = useAuth();
  const allowed = canViewInDevelopment({ isAuthenticated, role: user?.role });

  const [open, setOpen] = useState(false);
  const [conversation, setConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(false);

  const triggerRef = useRef(null);
  const panelRef = useRef(null);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);
  const unsubRef = useRef(() => {});

  // Ensure a conversation exists when the panel opens.
  const ensureConversation = useCallback(async () => {
    if (conversation) return conversation;
    setLoading(true);
    try {
      const list = await base44.agents.listConversations({ agent_name: AGENT_NAME });
      let conv = Array.isArray(list) && list.length > 0 ? list[0] : null;
      if (!conv) {
        conv = await base44.agents.createConversation({
          agent_name: AGENT_NAME,
          metadata: { name: 'Tamu Learning Guide', description: uiText.courseNavigatorAndLearnerSupport },
        });
      }
      setConversation(conv);
      setMessages(conv.messages || []);
      unsubRef.current = base44.agents.subscribeToConversation(conv.id, (data) => {
        setMessages(data.messages || []);
      });
      return conv;
    } catch (e) {
      console.error(uiText.tamuguidewidgetInitError, e);
      return null;
    } finally {
      setLoading(false);
    }
  }, [conversation]);

  const handleOpen = useCallback(() => {
    setOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    setOpen(false);
    // Return focus to the trigger button.
    setTimeout(() => triggerRef.current?.focus(), 0);
  }, []);

  const handleClear = useCallback(async () => {
    unsubRef.current();
    unsubRef.current = () => {};
    setConversation(null);
    setMessages([]);
    setInput('');
    await ensureConversation();
  }, [ensureConversation]);

  const sendMessage = useCallback(async (text) => {
    const conv = conversation || (await ensureConversation());
    if (!conv || !text.trim() || sending) return;
    setSending(true);
    setInput('');
    try {
      const updated = await base44.agents.addMessage(conv, { role: 'user', content: text.trim() });
      setConversation(updated);
    } catch (e) {
      console.error(uiText.tamuguidewidgetSendError, e);
    } finally {
      setSending(false);
    }
  }, [conversation, ensureConversation, sending]);

  // When the panel opens, ensure a conversation and focus the input.
  useEffect(() => {
    if (!open) return;
    ensureConversation();
    const t = setTimeout(() => inputRef.current?.focus(), 80);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Escape to close + simple focus trap.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
      } else if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll(
          'button, [href], input, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, handleClose]);

  // Auto-scroll to newest message.
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  // Cleanup subscription on unmount.
  useEffect(() => () => unsubRef.current(), []);

  if (!allowed) return null;

  const hasMessages = messages && messages.length > 0;

  return (
    <>
      <button
        ref={triggerRef}
        onClick={handleOpen}
        aria-label={uiText.askTheTamuGuide}
        aria-expanded={open}
        className="font-body tamu-guide-trigger"
        data-tamu-floating=""
        style={BTN_STYLE}
      >
        <MessageCircle size={16} aria-hidden="true" />
        {uiText.askTheTamuGuide}
      </button>

      {open && (
        <div
          // session-record-block: the conversation stays out of session recordings.
          className="tamu-guide-overlay session-record-block"
          style={OVERLAY}
          onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}
        >
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={uiText.tamuLearningGuideChat}
            style={PANEL}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div style={HEADER}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sparkles size={16} style={{ color: '#e8b85b' }} aria-hidden="true" />
                <span className="font-heading" style={{ color: '#f8f0df', fontSize: '1rem', fontWeight: 500, letterSpacing: '0.02em' }}>
                  Tamu Learning Guide
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <button
                  onClick={handleClear}
                  aria-label={uiText.clearConversationAndStartA}
                  title={uiText.clearConversation}
                  style={{ background: 'none', border: 'none', color: 'rgba(243,234,216,0.6)', cursor: 'pointer', padding: '0.3rem', borderRadius: '4px', display: 'inline-flex' }}
                  className="tamu-guide-icon-btn"
                >
                  <Trash2 size={15} aria-hidden="true" />
                </button>
                <button
                  onClick={handleClose}
                  aria-label={uiText.closeChat}
                  title={uiText.close}
                  style={{ background: 'none', border: 'none', color: 'rgba(243,234,216,0.6)', cursor: 'pointer', padding: '0.3rem', borderRadius: '4px', display: 'inline-flex' }}
                  className="tamu-guide-icon-btn"
                >
                  <X size={17} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Privacy notice */}
            <div style={{ padding: '0.5rem 1rem', borderBottom: '1px solid rgba(232,184,91,0.1)', backgroundColor: 'rgba(232,184,91,0.04)' }}>
              <p className="font-body" style={{ color: 'rgba(243,234,216,0.55)', fontSize: 'max(0.68rem, var(--tamu-text-floor, 0px))', lineHeight: 1.45, margin: 0 }}>
                {PRIVACY_NOTICE}
              </p>
            </div>

            {/* Messages */}
            <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', padding: '0.85rem 1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {/* Greeting as initial assistant message */}
                <MessageBubble message={{ role: 'assistant', content: GREETING }} />

                {/* Suggested questions (only before any real messages) */}
                {!hasMessages && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.25rem' }}>
                    {(suggestedText.questions || SUGGESTED_QUESTIONS).map((q) => (
                      <button
                        key={q}
                        onClick={() => sendMessage(q)}
                        disabled={sending}
                        className="font-body tamu-guide-chip"
                        style={{
                          background: 'rgba(232,184,91,0.1)',
                          border: '1px solid rgba(232,184,91,0.3)',
                          color: '#e8b85b',
                          borderRadius: '999px',
                          padding: '0.4rem 0.8rem',
                          fontSize: 'max(0.74rem, var(--tamu-text-floor, 0px))',
                          cursor: sending ? 'not-allowed' : 'pointer',
                          opacity: sending ? 0.5 : 1,
                          fontFamily: "'DM Sans', sans-serif",
                        }}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                )}

                {hasMessages && messages.map((m, i) => (
                  <MessageBubble key={i} message={m} />
                ))}

                {loading && (
                  <div style={{ display: 'flex', justifyContent: 'center', padding: '0.5rem' }}>
                    <div style={{ width: '1.4rem', height: '1.4rem', border: '2px solid rgba(232,184,91,0.2)', borderTopColor: '#e8b85b', borderRadius: '50%', animation: 'tamuGuideSpin 0.7s linear infinite' }} />
                  </div>
                )}
              </div>
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => { e.preventDefault(); sendMessage(input); }}
              style={{ display: 'flex', gap: '0.5rem', padding: '0.75rem 1rem', borderTop: '1px solid rgba(232,184,91,0.18)', flexShrink: 0 }}
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={uiText.askAQuestion}
                aria-label={uiText.typeAMessageToThe}
                className="font-body"
                style={{
                  flex: 1,
                  background: 'rgba(243,234,216,0.05)',
                  border: '1px solid rgba(243,234,216,0.15)',
                  borderRadius: '8px',
                  padding: '0.6rem 0.85rem',
                  color: '#f8f0df',
                  fontSize: '0.88rem',
                  outline: 'none',
                  fontFamily: "'DM Sans', sans-serif",
                }}
              />
              <button
                type="submit"
                disabled={sending || !input.trim()}
                aria-label={uiText.sendMessage}
                style={{
                  background: '#e8b85b',
                  color: '#24150f',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '0 0.85rem',
                  cursor: sending || !input.trim() ? 'not-allowed' : 'pointer',
                  opacity: sending || !input.trim() ? 0.5 : 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Send size={16} aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      )}

      <style>{`
        @keyframes tamuGuideSpin { to { transform: rotate(360deg); } }
        .tamu-guide-trigger:focus-visible {
          outline: 2px solid #e8b85b;
          outline-offset: 3px;
        }
        .tamu-guide-trigger:hover { background-color: rgba(232,184,91,0.88); }
        .tamu-guide-icon-btn:focus-visible {
          outline: 2px solid #e8b85b;
          outline-offset: 2px;
        }
        .tamu-guide-icon-btn:hover { color: #f8f0df; }
        .tamu-guide-chip:focus-visible {
          outline: 2px solid #e8b85b;
          outline-offset: 2px;
        }
        .tamu-guide-chip:hover { background: rgba(232,184,91,0.18); }
        .tamu-guide-overlay input:focus { border-color: rgba(232,184,91,0.5); }
        @media (max-width: 480px) {
          .tamu-guide-trigger span { display: none; }
        }
      `}</style>
    </>
  );
}