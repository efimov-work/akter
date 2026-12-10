'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { isPhone } from '@/lib/contact';
import { BUDGETS, GOALS } from '@/lib/content';
import { useLead } from '@/lib/useLead';
import PhoneInput from './PhoneInput';

export default function RequestForm() {
  const { status, error, send } = useLead();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [invalidPhone, setInvalidPhone] = useState(false);
  const [budget, setBudget] = useState('');
  const [goal, setGoal] = useState('');
  const [website, setWebsite] = useState('');
  const interest = useSearchParams().get('interest')?.slice(0, 300) ?? '';

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isPhone(phone)) {
      setInvalidPhone(true);
      e.currentTarget.querySelector<HTMLInputElement>('input[name="phone"]')?.focus();
      return;
    }
    void send({ name, phone, budget, goal, interest, website });
  };

  if (status === 'success') {
    return (
      <div className="form-done" role="status">
        <b>Заявка отправлена</b>
        <p className="ok">Менеджер свяжется с вами.</p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-busy={status === 'sending'}>
      {interest ? (
        <p className="form-interest">
          К заявке приложено: <b>{interest}</b>
        </p>
      ) : null}
      <div className="fld">
        <label htmlFor="f-name">Имя, необязательно</label>
        <input id="f-name" className="inp" type="text" name="name" placeholder="Как к вам обращаться" autoComplete="name" maxLength={200} value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div className="fld">
        <label htmlFor="f-tel">Телефон</label>
        <PhoneInput id="f-tel" className="inp" placeholder="+7" value={phone} invalid={invalidPhone}
          onChange={(value) => { setPhone(value); if (isPhone(value)) setInvalidPhone(false); }} />
          {invalidPhone && <p id="phone-error" className="form-error" role="alert">Укажите номер телефона полностью</p>}
      </div>
      <div className="fld">
        <label htmlFor="f-bud">Бюджет, необязательно</label>
        <select id="f-bud" className="inp" name="budget" value={budget} onChange={(e) => setBudget(e.target.value)}>
          <option value="">Не указан</option>
          {BUDGETS.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </div>
      <div className="fld">
        <label htmlFor="f-goal">Цель покупки, необязательно</label>
        <select id="f-goal" className="inp" name="goal" value={goal} onChange={(e) => setGoal(e.target.value)}>
          <option value="">Не указана</option>
          {GOALS.map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-site">Сайт</label>
        <input id="f-site" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>
      <button className="btn" type="submit" disabled={status === 'sending'} style={{ marginTop: 16, width: '100%' }}>
        {status === 'sending' ? 'Отправляем...' : 'Отправить заявку'} <span className="arr">→</span>
      </button>
      {status === 'error' && error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}
      <span className="form-legal"><Link href="/privacy">Как обрабатываются данные заявки</Link></span>
    </form>
  );
}
