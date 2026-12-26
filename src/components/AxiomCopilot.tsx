import { useEffect, useRef, useState } from 'react';
import { Bot, Send, Sparkles, X } from 'lucide-react';

export interface AxiomProjectKnowledge {
  projectId: string;
  projectName: string;
  badgeText?: string;
  accentHex: string;
  panelBg?: string;
  proxyUrl?: string;
  welcomeMessage: string;
  contextDossier: string;
  suggestedPrompts: string[];
  faqs: { keywords: string[]; answer: string }[];
  bottomOffsetPx?: number;
}

interface ChatMsg {
  id: string;
  role: 'user' | 'model';
  text: string;
  source?: 'live' | 'local';
}

const DEFAULT_PROXY_URL = 'https://axiom-proxy.abhishekjdp2007.workers.dev';
const PROXY_TIMEOUT_MS = 10_000;

function formatRichText(text: string) {
  return text.split('\n').map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    return (
      <div key={lineIdx} style={{ minHeight: line.trim() ? undefined : 6 }}>
        {parts.map((part, i) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={i} style={{ color: '#f4f1ea', fontWeight: 600 }}>
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith('`') && part.endsWith('`')) {
            return (
              <code
                key={i}
                style={{
                  fontFamily: 'ui-monospace, SFMono-Regular, monospace',
                  fontSize: '0.88em',
                  padding: '1px 5px',
                  borderRadius: 4,
                  background: 'rgba(255,255,255,0.08)',
                }}
              >
                {part.slice(1, -1)}
              </code>
            );
          }
          return <span key={i}>{part}</span>;
        })}
      </div>
    );
  });
}

function answerLocally(query: string, knowledge: AxiomProjectKnowledge): string {
  const q = query.trim().toLowerCase();
  for (const faq of knowledge.faqs) {
    if (faq.keywords.some((kw) => q.includes(kw.toLowerCase()))) {
      return faq.answer;
    }
  }
  return `I’m **AXIOM**, your built-in guide for **${knowledge.projectName}**.\n\nTry tapping one of the quick questions below, or ask me about any module, physics formula, control, or creator credit in this lab!`;
}

export function AxiomCopilot({ knowledge }: { knowledge: AxiomProjectKnowledge }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [messages, setMessages] = useState<ChatMsg[]>(() => [
    { id: 'welcome', role: 'model', text: knowledge.welcomeMessage, source: 'local' },
  ]);

  const abortRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const proxyUrl = knowledge.proxyUrl || DEFAULT_PROXY_URL;
  const bottomOffset = knowledge.bottomOffsetPx ?? 58;

  useEffect(() => {
    if (!open) return;
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, open, loading]);

  useEffect(() => {
    if (!loading) return;
    const started = Date.now();
    const id = window.setInterval(() => {
      setElapsed(Math.round((Date.now() - started) / 100) / 10);
    }, 200);
    return () => {
      window.clearInterval(id);
      queueMicrotask(() => setElapsed(0));
    };
  }, [loading]);

  const sendQuery = async (raw: string) => {
    const query = raw.trim();
    if (!query || loading) return;

    const userMsg: ChatMsg = { id: `u-${Date.now()}`, role: 'user', text: query };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;
    const timer = window.setTimeout(() => controller.abort(), PROXY_TIMEOUT_MS);

    try {
      const historyPayload = nextHistory
        .filter((m) => m.id !== 'welcome')
        .slice(-6)
        .map((m) => ({ role: m.role, text: m.text.slice(0, 600) }));

      const res = await fetch(proxyUrl, {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `[Active Project: ${knowledge.projectName} — Use plain Unicode math like E/ρ, σ/ρ, L/D, ≤, ≥, no LaTeX $...$] ${query}`,
          history: historyPayload,
          projectContext: knowledge.contextDossier.slice(0, 4400),
        }),
      });

      if (res.ok) {
        const data = (await res.json()) as { reply?: string };
        if (data?.reply) {
          setMessages((prev) => [
            ...prev,
            { id: `m-${Date.now()}`, role: 'model', text: data.reply!, source: 'live' },
          ]);
          return;
        }
      }
      throw new Error('Fallback');
    } catch {
      const localReply = answerLocally(query, knowledge);
      setMessages((prev) => [
        ...prev,
        { id: `m-${Date.now()}`, role: 'model', text: localReply, source: 'local' },
      ]);
    } finally {
      window.clearTimeout(timer);
      abortRef.current = null;
      setLoading(false);
    }
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Ask AXIOM about ${knowledge.projectName}`}
          style={{
            position: 'fixed',
            right: 14,
            bottom: `calc(${bottomOffset}px + env(safe-area-inset-bottom, 0px))`,
            zIndex: 65,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 7,
            height: 36,
            padding: '0 14px',
            borderRadius: 999,
            border: `1px solid ${knowledge.accentHex}88`,
            background: 'rgba(10, 12, 16, 0.92)',
            backdropFilter: 'blur(14px)',
            color: '#f1eee8',
            fontFamily: 'ui-monospace, SFMono-Regular, monospace',
            fontSize: 10.5,
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            boxShadow: '0 12px 32px rgba(0,0,0,0.58)',
            cursor: 'pointer',
          }}
        >
          <Sparkles size={13} color={knowledge.accentHex} />
          <span>Ask AXIOM</span>
        </button>
      )}

      {open && (
        <aside
          role="dialog"
          aria-label={`AXIOM AI Guide for ${knowledge.projectName}`}
          style={{
            position: 'fixed',
            right: 12,
            bottom: `calc(12px + env(safe-area-inset-bottom, 0px))`,
            width: 'min(392px, calc(100vw - 24px))',
            height: 'min(540px, calc(100dvh - 82px))',
            zIndex: 75,
            display: 'flex',
            flexDirection: 'column',
            borderRadius: 16,
            border: `1px solid ${knowledge.accentHex}55`,
            background: knowledge.panelBg ?? 'rgba(10, 13, 17, 0.97)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 28px 80px rgba(0,0,0,0.78)',
            overflow: 'hidden',
            color: '#f1eee8',
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              padding: '11px 14px',
              borderBottom: '1px solid rgba(255,255,255,0.09)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  border: `1px solid ${knowledge.accentHex}66`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: knowledge.accentHex,
                  flexShrink: 0,
                }}
              >
                <Bot size={14} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 12.5, fontWeight: 600 }}>AXIOM Guide</span>
                  <span
                    style={{
                      fontSize: 8.5,
                      fontFamily: 'ui-monospace, monospace',
                      letterSpacing: '0.1em',
                      padding: '1px 5px',
                      borderRadius: 4,
                      border: `1px solid ${knowledge.accentHex}55`,
                      color: knowledge.accentHex,
                    }}
                  >
                    {knowledge.badgeText ?? 'SCAR TERMINAL'}
                  </span>
                </div>
                <div style={{ fontSize: 10.5, color: '#9ca3af', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {knowledge.projectName}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AXIOM"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 8,
                width: 28,
                height: 28,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#d1d5db',
                cursor: 'pointer',
              }}
            >
              <X size={14} />
            </button>
          </div>

          <div
            ref={scrollRef}
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '12px 13px',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            {messages.map((m) => (
              <div
                key={m.id}
                style={{
                  alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '90%',
                  padding: '9px 12px',
                  borderRadius: m.role === 'user' ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
                  border:
                    m.role === 'user'
                      ? `1px solid ${knowledge.accentHex}55`
                      : '1px solid rgba(255,255,255,0.08)',
                  background:
                    m.role === 'user'
                      ? `${knowledge.accentHex}22`
                      : 'rgba(255,255,255,0.035)',
                  fontSize: 12.2,
                  lineHeight: 1.55,
                  color: '#e6e3dc',
                }}
              >
                {formatRichText(m.text)}
                {m.role === 'model' && m.id !== 'welcome' && (
                  <div style={{ marginTop: 5, fontSize: 9, fontFamily: 'ui-monospace, monospace', color: '#7b8088', letterSpacing: '0.08em' }}>
                    {m.source === 'live' ? 'SCAR TERMINAL · LIVE' : 'INSTANT GUIDE'}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div style={{ alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: 10, padding: '8px 11px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)', fontSize: 11.5, color: '#9ca3af' }}>
                <span>AXIOM is thinking ({elapsed.toFixed(1)}s)…</span>
                <button
                  type="button"
                  onClick={() => abortRef.current?.abort()}
                  style={{
                    fontSize: 10,
                    padding: '2px 7px',
                    borderRadius: 6,
                    border: `1px solid ${knowledge.accentHex}66`,
                    background: 'transparent',
                    color: knowledge.accentHex,
                    cursor: 'pointer',
                  }}
                >
                  Instant
                </button>
              </div>
            )}

            {messages.length <= 2 && !loading && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 2 }}>
                {knowledge.suggestedPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendQuery(prompt)}
                    style={{
                      textAlign: 'left',
                      fontSize: 11,
                      padding: '5px 10px',
                      borderRadius: 999,
                      border: '1px solid rgba(255,255,255,0.12)',
                      background: 'rgba(255,255,255,0.03)',
                      color: '#d4d0c7',
                      cursor: 'pointer',
                    }}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendQuery(input);
            }}
            style={{
              display: 'flex',
              gap: 8,
              padding: '10px 12px',
              borderTop: '1px solid rgba(255,255,255,0.09)',
              background: 'rgba(0,0,0,0.28)',
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about this lab…"
              aria-label="Ask AXIOM a question"
              style={{
                flex: 1,
                minWidth: 0,
                height: 36,
                padding: '0 11px',
                borderRadius: 9,
                border: '1px solid rgba(255,255,255,0.14)',
                background: 'rgba(255,255,255,0.04)',
                color: '#f1eee8',
                fontSize: 12.2,
                outline: 'none',
              }}
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Send message"
              style={{
                width: 36,
                height: 36,
                borderRadius: 9,
                border: 'none',
                background: !input.trim() || loading ? 'rgba(255,255,255,0.1)' : knowledge.accentHex,
                color: '#090b0f',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: !input.trim() || loading ? 'default' : 'pointer',
                flexShrink: 0,
              }}
            >
              <Send size={14} />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
