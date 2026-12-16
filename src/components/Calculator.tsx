'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { CALC } from '@/lib/content';
import { money, num, years } from '@/lib/format';
import { requestHref } from '@/lib/interest';
import styles from './Calculator.module.css';

const PRESETS = [
  { id: '110', label: '110 м², 82 млн ₽', price: 82, adr: 28000, occ: 60 },
  { id: '286', label: '286 м², 230 млн ₽', price: 230, adr: 72000, occ: 55 },
  { id: '300', label: '300 м², 200 млн ₽', price: 200, adr: 65000, occ: 56 }
] as const;

type SliderProps = {
  id: string;
  label: string;
  value: number;
  text: string;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
};

function Slider({ id, label, value, text, min, max, step, onChange }: SliderProps) {
  return (
    <label className={styles.slider} htmlFor={id}>
      <span className={styles.sliderRow}>
        <span>{label}</span>
        <strong>{text}</strong>
      </span>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={text}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

export default function Calculator() {
  const [price, setPrice] = useState(CALC.price.value);
  const [adr, setAdr] = useState(CALC.adr.value);
  const [occ, setOcc] = useState(CALC.occ.value);
  const [fee, setFee] = useState(CALC.fee.value);

  const gross = Math.round(adr * 365 * (occ / 100));
  const net = Math.round(gross * (1 - fee / 100));
  const monthly = Math.round(net / 12);
  const yieldPct = ((net / (price * 1e6)) * 100).toFixed(1).replace('.', ',');
  const payback = years(price * 1e6 / Math.max(net, 1));

  const priceText = `${String(price).replace('.', ',')} млн ₽`;
  const adrText = `${num(adr)} ₽`;

  return (
    <section id="calc" className={styles.section} aria-labelledby="calc-heading">
      <div className={styles.wrap}>
        <div className={styles.head}>
          <div>
            <h2 id="calc-heading">Калькулятор аренды и доходности</h2>
            <p className={styles.sub}>
              Оцените сценарную экономику апартамента на первой линии с учётом суточной ставки, годовой загрузки и комиссии управления.
            </p>
          </div>
          <div className={styles.presets} role="group" aria-label="Сценарии по реальным лотам">
            {PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className={styles.presetBtn}
                aria-pressed={price === preset.price && adr === preset.adr}
                onClick={() => {
                  setPrice(preset.price);
                  setAdr(preset.adr);
                  setOcc(preset.occ);
                }}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.grid}>
          <div className={styles.controls}>
            <Slider id="calc-price" label="Стоимость апартамента" value={price} text={priceText} min={CALC.price.min} max={CALC.price.max} step={CALC.price.step} onChange={setPrice} />
            <Slider id="calc-adr" label="Средняя ставка за сутки" value={adr} text={adrText} min={CALC.adr.min} max={CALC.adr.max} step={CALC.adr.step} onChange={setAdr} />
            <Slider id="calc-occ" label="Среднегодовая загрузка" value={occ} text={`${occ}%`} min={CALC.occ.min} max={CALC.occ.max} step={CALC.occ.step} onChange={setOcc} />
            <Slider id="calc-fee" label="Управление и эксплуатация" value={fee} text={`${fee}% выручки`} min={CALC.fee.min} max={CALC.fee.max} step={CALC.fee.step} onChange={setFee} />
            <p className={styles.note}>
              Сценарный расчёт не включает налог с дохода, страховку и индивидуальную ипотечную ставку.
            </p>
          </div>

          <div className={styles.result} aria-live="polite">
            <div className={styles.mainMetric}>
              <span>Чистый доход в год</span>
              <strong>{money(net)}</strong>
            </div>

            <div className={styles.subMetrics}>
              <div>
                <span>В месяц в среднем</span>
                <strong>{num(Math.round(monthly / 1000) * 1000)} ₽</strong>
              </div>
              <div>
                <span>Арендная доходность</span>
                <strong className={styles.accentValue}>{yieldPct}% годовых</strong>
              </div>
            </div>

            <div className={styles.footer}>
              <span>Простая окупаемость арендой: {payback}</span>
              <Link
                className={styles.cta}
                href={requestHref(`Калькулятор аренды: ${priceText}, ставка ${adrText}/сут, загрузка ${occ}%`)}
              >
                Обсудить расчёт <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
