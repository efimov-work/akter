'use client';

import { MessageCircle, Send, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import { asset } from '@/lib/asset';
import { CHAT } from '@/lib/chat';
import { answer, topicById } from '@/lib/chatEngine';
import { CONTACTS } from '@/lib/content';
import { reachGoal } from '@/lib/metrika';

const staticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === '1';

type Msg = { from: 'bot' | 'me'; text: string };

const T = CHAT.theme;
const SESSION_KEY = 'chat:session';

function session(): string {
  try {
    let id = sessionStorage.getItem(SESSION_KEY);
    if (!id) {
      id = Math.random().toString(36).slice(2, 8);
      sessionStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return 'anon';
  }
}

function forward(text: string, reply: string, phone: string) {
  return fetch(asset('/api/chat'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ session: session(), page: location.pathname + location.hash, text, reply, phone }),
    keepalive: true
  });
}

const fab: CSSProperties = {
  position: 'fixed',
  right: 'max(14px, env(safe-area-inset-right))',
  bottom: 'max(14px, env(safe-area-inset-bottom))',
  zIndex: 45,
  width: 48,
  height: 48,
  borderRadius: '50%',
  border: '1px solid rgba(196, 219, 236, 0.28)',
  background: '#12212F',
  color: '#DFCBB0',
  cursor: 'pointer',
  boxShadow: '0 10px 26px -8px rgba(3, 8, 13, 0.65)',
  display: 'grid',
  placeItems: 'center'
};

const chip: CSSProperties = {
  border: `1px solid ${T.line}`,
  background: 'rgba(196, 219, 236, 0.06)',
  color: T.text,
  borderRadius: 3,
  padding: '7px 11px',
  fontSize: 13,
  lineHeight: 1.25,
  cursor: 'pointer',
  textAlign: 'left'
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: 'bot', text: CHAT.greeting }]);
  const [next, setNext] = useState<string[]>(CHAT.start);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: 'smooth' });
  }, [msgs, typing]);

  const ask = async (text: string, topicId?: string) => {
    const clean = text.trim();
    if (!clean || typing) return;
    const reply = answer(CHAT, clean, topicId);
    setMsgs((m) => [...m, { from: 'me', text: clean }]);
    setNext([]);
    if (staticExport && reply.phone) {
        setMsgs(m => [...m, { from: 'bot', text: 'В этом чате номер не отправляется. Способы связи указаны в разделе «Контакты».' }]);
        setNext(reply.next);
        return;
    }

    if (!reply.phone) {
      setMsgs((m) => [...m, { from: 'bot', text: reply.text }]);
      setNext(reply.next);
      if (!staticExport) void forward(clean, reply.text, '').catch(() => undefined);
      return;
    }

    setTyping(true);
    try {
      const response = await forward(clean, reply.text, reply.phone);
      if (!response.ok || (await response.json()).accepted !== true) throw new Error('Lead was not saved');
      setMsgs((m) => [...m, { from: 'bot', text: reply.text }]);
      setNext(reply.next);
      reachGoal('lead');
    } catch {
      setMsgs((m) => [...m, { from: 'bot', text: 'Заявку сохранить не удалось. Повторите отправку или используйте форму на странице контактов.' }]);
    } finally {
      setTyping(false);
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    void ask(input);
    setInput('');
  };

  const toggle = () => setOpen((value) => !value);

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label={CHAT.title}
          style={{
            position: 'fixed',
            right: 'max(14px, env(safe-area-inset-right))',
            bottom: 'calc(max(14px, env(safe-area-inset-bottom)) + 60px)',
            zIndex: 80,
            width: 'min(380px, calc(100vw - 28px))',
            height: 'min(540px, calc(100svh - 110px))',
            display: 'flex',
            flexDirection: 'column',
            background: T.bg,
            color: T.text,
            border: `1px solid ${T.line}`,
            borderRadius: 6,
            overflow: 'hidden',
            boxShadow: '0 24px 64px -16px rgba(3, 8, 13, 0.75)',
            fontFamily: 'inherit'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderBottom: `1px solid ${T.line}`, background: T.panel }}>
            <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#6FA8C3', flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 500, fontSize: 15 }}>{CHAT.title}</div>
              <div style={{ fontSize: 12, color: T.muted }}>{CHAT.subtitle}</div>
            </div>
            {CONTACTS.phoneHref && (
              <a href={CONTACTS.phoneHref} aria-label={`Позвонить ${CONTACTS.phone}`} style={{ color: T.accent, fontSize: 13, whiteSpace: 'nowrap', textDecoration: 'none' }}>
                Позвонить
              </a>
            )}
            <button
              type="button"
              onClick={toggle}
              aria-label="Закрыть чат"
              style={{ border: 0, background: 'transparent', color: T.muted, cursor: 'pointer', padding: 6, display: 'grid', placeItems: 'center' }}
            >
              <X size={20} strokeWidth={1.8} aria-hidden />
            </button>
          </div>
          <div ref={list} role="log" aria-label="Переписка" style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {msgs.map((m, i) => (
              <div
                key={i}
                style={{
                  alignSelf: m.from === 'me' ? 'flex-end' : 'flex-start',
                  maxWidth: '86%',
                  padding: '10px 14px',
                  borderRadius: 6,
                  fontSize: 14,
                  lineHeight: 1.5,
                  whiteSpace: 'pre-line',
                  ...(m.from === 'me' ? { background: T.accent, color: T.accentText } : { background: T.panel, border: `1px solid ${T.line}` })
                }}
              >
                {m.text}
              </div>
            ))}
            {typing && (
              <div style={{ alignSelf: 'flex-start', padding: '10px 14px', borderRadius: 6, background: T.panel, color: T.muted, fontSize: 14 }}>
                Сохраняем заявку…
              </div>
            )}
            {next.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
                {next.map((id) => {
                  const t = topicById(CHAT, id);
                  return t ? (
                    <button type="button" key={id} style={chip} onClick={() => ask(t.label, t.id)}>
                      {t.label}
                    </button>
                  ) : null;
                })}
              </div>
            )}
          </div>
          <form onSubmit={submit} style={{ display: 'flex', gap: 8, padding: 12, borderTop: `1px solid ${T.line}`, background: T.panel }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={staticExport ? 'Напишите вопрос' : 'Вопрос или номер телефона'}
              aria-label="Сообщение"
              maxLength={600}
              style={{ flex: 1, minWidth: 0, fontSize: 16, padding: '10px 12px', borderRadius: 3, border: `1px solid ${T.line}`, background: T.bg, color: T.text, outline: 'none' }}
            />
            <button
              type="submit"
              aria-label="Отправить"
              disabled={typing}
              style={{ border: 0, borderRadius: 3, width: 44, height: 44, background: T.accent, color: T.accentText, cursor: 'pointer', display: 'grid', placeItems: 'center' }}
            >
              <Send size={17} strokeWidth={1.8} aria-hidden />
            </button>
          </form>
          <Link href="/contacts" onClick={() => setOpen(false)} style={{ padding: '0 14px 12px', background: T.panel, fontSize: 12.5, color: T.accent, textDecoration: 'underline', textUnderlineOffset: 3 }}>
            Открыть форму заявки
          </Link>
        </div>
      )}
      <button type="button" style={fab} onClick={toggle} aria-label={open ? 'Закрыть помощника' : 'Открыть помощника'} aria-expanded={open}>
        {open ? <X size={22} strokeWidth={1.8} aria-hidden /> : <MessageCircle size={22} strokeWidth={1.8} aria-hidden />}
      </button>
    </>
  );
}
