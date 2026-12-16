import { Baby, BellRing, Building2, Car, Dumbbell, ShieldCheck, Sparkles, Utensils, Waves } from 'lucide-react';
import { INFRA } from '@/lib/content';
import styles from './Infrastructure.module.css';

const ICONS = {
  waves: Waves,
  sparkles: Sparkles,
  dumbbell: Dumbbell,
  utensils: Utensils,
  building: Building2,
  car: Car,
  shield: ShieldCheck,
  concierge: BellRing,
  baby: Baby
} as const;

export default function Infrastructure() {
  return (
    <section id="infra" className={styles.section} aria-labelledby="infra-heading">
      <div className={styles.wrap}>
        <div className={styles.head}>
          <h2 id="infra-heading">Инфраструктура комплекса</h2>
          <p>Закрытая территория площадью 6 га объединяет собственный пляж, SPA, рестораны, детский сад и 4-уровневый паркинг.</p>
        </div>

        <ul className={styles.grid}>
          {INFRA.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <li key={item.title} className={styles.card}>
                <div className={styles.iconBox}>
                  <Icon size={20} strokeWidth={1.8} aria-hidden />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
