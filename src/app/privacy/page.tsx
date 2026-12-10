import RouteFrame from '@/components/RouteFrame';
import { guideMetadata } from '@/lib/guide';

export const metadata = {
  ...guideMetadata('/privacy', 'Обработка данных', 'Как используются данные заявки на сайте «Актёр Гэлакси».', undefined, 'website'),
  robots: { index: false, follow: true }
};

export default function PrivacyPage() {
  return (
    <RouteFrame className="site-inner">
      <div className="wrap route-intro site-map">
        <h1 className="disp">Данные заявки</h1>
        <section>
          <h2 className="disp">Форма обратной связи</h2>
          <p>Чтобы ответить на запрос, сайт сохраняет указанные вами имя, телефон, бюджет, цель покупки и выбранную планировку или расчёт. Для обратного звонка нужен номер телефона.</p>
        </section>
        <section>
          <h2 className="disp">Чат</h2>
          <p>Ответы на типовые вопросы формируются автоматически. Номер телефона сохраняется как заявка только после ответа сервера. Текст переписки и заявки могут передаваться в рабочий чат Telegram при настроенной интеграции.</p>
        </section>
      </div>
    </RouteFrame>
  );
}
