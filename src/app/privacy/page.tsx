import Link from 'next/link';
import RouteFrame from '@/components/RouteFrame';
import { guideMetadata } from '@/lib/guide';
import styles from '../[section]/section.module.css';

export const metadata = {
  ...guideMetadata('/privacy', 'Обработка данных', 'Как используются данные заявки на сайте «Актёр Гэлакси».', undefined, 'website'),
  robots: { index: false, follow: true }
};

export default function PrivacyPage() {
  return (
    <RouteFrame>
      <section className={styles.intro}>
        <div className={styles.wrap}>
          <nav className={styles.crumbs} aria-label="Путь по сайту">
            <Link href="/">Главная</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Обработка данных</span>
          </nav>
          <h1>Данные заявки</h1>
        </div>
      </section>

      <div style={{ background: '#EEF2F5', color: '#0F1D29', padding: '36px 0 64px' }}>
        <div className={styles.wrap}>
          <div style={{ maxWidth: 720, display: 'flex', flexDirection: 'column', gap: 24 }}>
            <section>
              <h2 style={{ fontFamily: 'var(--fd)', fontWeight: 400, margin: '0 0 8px' }}>Форма обратной связи</h2>
              <p style={{ margin: 0, color: '#475866' }}>
                Чтобы ответить на запрос, сайт сохраняет указанные вами имя, телефон, бюджет, цель покупки и выбранную планировку или расчёт. Для обратного звонка нужен номер телефона.
              </p>
            </section>
            <section>
              <h2 style={{ fontFamily: 'var(--fd)', fontWeight: 400, margin: '0 0 8px' }}>Чат</h2>
              <p style={{ margin: 0, color: '#475866' }}>
                Ответы на типовые вопросы формируются автоматически. Номер телефона сохраняется как заявка только после подтверждения сервера.
              </p>
            </section>
          </div>
        </div>
      </div>
    </RouteFrame>
  );
}
