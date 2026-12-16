import { GALLERY } from '@/lib/content';
import ImageGallery from './ImageGallery';
import styles from './Gallery.module.css';

export default function Gallery() {
  const images = GALLERY.map((item) => ({
    src: item.img,
    alt: item.alt,
    label: item.caption
  }));

  return (
    <section id="gallery" className={styles.section} aria-labelledby="gallery-heading">
      <div className={styles.wrap}>
        <div className={styles.head}>
          <h2 id="gallery-heading">Фотографии комплекса</h2>
          <p>Нажмите на любой снимок, чтобы открыть просмотр крупным планом.</p>
        </div>

        <ImageGallery
          title="Фотографии «Актёр Гэлакси»"
          images={images}
          className={styles.grid}
          thumbnailClassName={styles.card}
          thumbnailWidth={640}
          thumbnailHeight={400}
        />
      </div>
    </section>
  );
}
