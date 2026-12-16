'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState, type FormEvent } from 'react';
import { isPhone } from '@/lib/contact';
import { BUDGETS, GOALS } from '@/lib/content';
import { useLead } from '@/lib/useLead';
import PhoneInput from './PhoneInput';
import styles from './RequestForm.module.css';

export default function RequestForm() {
  const { status, error, send } = useLead();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [invalidPhone, setInvalidPhone] = useState(false);
  const [budget, setBudget] = useState('');
  const [goal, setGoal] = useState('');
  const [website, setWebsite] = useState('');
  const [interest, setInterest] = useState('');

  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get('interest');
    if (value) setInterest(value.slice(0, 300));
  }, []);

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
      <div className={styles.done} role="status">
        <strong>Заявка отправлена</strong>
        <p>Менеджер свяжется с вами с подборкой лотов и условиями.</p>
      </div>
    );
  }

  return (
    <form className={styles.form} noValidate onSubmit={onSubmit} aria-busy={status === 'sending'}>
      <label className={styles.field} htmlFor="f-name">
        <span>Имя (необязательно)</span>
        <input
          id="f-name"
          type="text"
          name="name"
          placeholder="Как к вам обращаться"
          autoComplete="name"
          maxLength={200}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <div className={styles.field}>
        <label htmlFor="f-tel">Телефон</label>
        <PhoneInput
          id="f-tel"
          placeholder="+7"
          value={phone}
          invalid={invalidPhone}
          onChange={(value) => {
            setPhone(value);
            if (isPhone(value)) setInvalidPhone(false);
          }}
        />
        {invalidPhone && (
          <p id="phone-error" className="form-error" role="alert">
            Укажите номер телефона полностью
          </p>
        )}
      </div>

      <div className={styles.row}>
        <label className={styles.field} htmlFor="f-bud">
          <span>Бюджет (необязательно)</span>
          <select id="f-bud" name="budget" value={budget} onChange={(e) => setBudget(e.target.value)}>
            <option value="">Не указан</option>
            {BUDGETS.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>

        <label className={styles.field} htmlFor="f-goal">
          <span>Цель покупки (необязательно)</span>
          <select id="f-goal" name="goal" value={goal} onChange={(e) => setGoal(e.target.value)}>
            <option value="">Не указана</option>
            {GOALS.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="hp" aria-hidden="true">
        <label htmlFor="f-site">Сайт</label>
        <input id="f-site" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>

      <button className={styles.submit} type="submit" disabled={status === 'sending'}>
        <span>{status === 'sending' ? 'Отправляем…' : 'Отправить заявку'}</span>
        <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden />
      </button>

      {status === 'error' && error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}

      <p className={styles.legal}>
        <Link href="/privacy">Как обрабатываются данные заявки</Link>
      </p>
    </form>
  );
}
