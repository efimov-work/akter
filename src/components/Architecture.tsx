import { ARCH_FACTS, ARCH_PHOTOS } from '@/lib/content';
import styles from './Architecture.module.css';

export default function Architecture() {
  return (
    <section id="arch" className={styles.section} aria-labelledby="arch-heading">
      <div className={styles.wrap}>
        <div className={styles.head}>
          <div>
            <h2 id="arch-heading">Архитектура комплекса</h2>
            <p className={styles.lead}>
              Плавный каскад террас обращён к Чёрному морю, а в центре здания расположен крытый атриум под стеклянной кровлей, объединяющий жилую и курортную инфраструктуру.
            </p>
          </div>
        </div>

        <div className={styles.mediaGrid}>
          <figure className={styles.photoCard}>
            <img src={ARCH_PHOTOS.main.img} alt={ARCH_PHOTOS.main.alt} width={1440} height={1440} loading="lazy" />
            <figcaption>Стеклянный купол атриума и каскадные террасы в вечерней подсветке</figcaption>
          </figure>
          <figure className={styles.photoCard}>
            <img src={ARCH_PHOTOS.inset.img} alt={ARCH_PHOTOS.inset.alt} width={1440} height={810} loading="lazy" />
            <figcaption>Волнообразный фасад и каскадные террасы с видом на море</figcaption>
          </figure>
        </div>

        <dl className={styles.facts}>
          {ARCH_FACTS.map((item) => (
            <div key={item.label} className={styles.fact}>
              <dd>{item.value}</dd>
              <dt>{item.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
