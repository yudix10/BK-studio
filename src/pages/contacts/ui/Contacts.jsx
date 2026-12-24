import { useState } from 'react';
import styles from './Contacts.module.scss';

const contacts = [
  {
    title: 'Отдел продаж',
    phone: '+7(800)100-23-69',
    href: 'tel:88001002369',
    note: 'Звонок бесплатный',
  },
  {
    title: 'Служба поддержки',
    phone: '+7(831)274-63-69',
    href: 'tel:+78312746369',
  },
  {
    title: 'Администрация',
    phone: '+7(831)462-18-95',
    href: 'tel:+78314621895',
  },
  {
    title: 'Отдел управления персоналом',
    phone: '+7(831)437-84-50',
    href: 'tel:+78314378450',
  },
];

function Contacts() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Здесь нужно подключить отправку формы
    // к вашему backend или сервису обработки заявок.
  };

  return (
    <main className={styles.contactsPage}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.breadcrumbs}>
            <a href="/">Главная</a>
            <span>/</span>
            <span>Контакты</span>
          </div>

          <div className={styles.heroContent}>
            <div className={styles.heroText}>
              <span className={styles.eyebrow}>
                БК-СТУДИЯ / КОНТАКТЫ
              </span>

              <h1>
                ДАВАЙТЕ
                <br />
                <span>БУДЕМ НА СВЯЗИ</span>
              </h1>

              <p>
                Готовы ответить на ваши вопросы, обсудить проект
                и помочь подобрать оборудование под ваши задачи.
              </p>
            </div>

            <div className={styles.heroNote}>
              <span className={styles.noteLine} />
              <span>Работаем по всей России</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.mainSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.eyebrow}>КАК НАС НАЙТИ</span>
              <h2>Контактная информация</h2>
            </div>

            <p>
              Выберите удобный способ связи или оставьте заявку —
              мы свяжемся с вами.
            </p>
          </div>

          <div className={styles.contentGrid}>
            <div className={styles.infoColumn}>
              <div className={styles.infoBlock}>
                <span className={styles.blockNumber}>01</span>

                <div className={styles.blockContent}>
                  <h3>Телефоны</h3>

                  <div className={styles.phoneList}>
                    {contacts.map((contact) => (
                      <div className={styles.phoneItem} key={contact.title}>
                        <span>{contact.title}</span>
                        <a href={contact.href}>{contact.phone}</a>
                        {contact.note && (
                          <small>{contact.note}</small>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className={styles.infoBlock}>
                <span className={styles.blockNumber}>02</span>

                <div className={styles.blockContent}>
                  <h3>Адрес</h3>
                  <p>
                    603057, г. Нижний Новгород,
                    <br />
                    пр. Гагарина, д. 50, корп. 15, оф. 205
                  </p>
                  <span className={styles.workTime}>
                    Пн–Пт · с 08:00 до 17:00
                  </span>
                </div>
              </div>

              <div className={styles.infoBlock}>
                <span className={styles.blockNumber}>03</span>

                <div className={styles.blockContent}>
                  <h3>Электронная почта</h3>

                  <div className={styles.emailList}>
                    <a href="mailto:info@bk-s.pro">
                      info@bk-s.pro
                      <span>Отдел продаж</span>
                    </a>

                    <a href="mailto:nstil@bk-s.pro">
                      nstil@bk-s.pro
                      <span>Администрация</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className={styles.requisites}>
                <span className={styles.eyebrow}>РЕКВИЗИТЫ</span>
                <p>
                  ООО «ПКФ «БК-студия»
                  <br />
                  ИНН 5260089426 · КПП 526001001
                  <br />
                  БИК 042202705 · ОКПО 550800078
                  <br />
                  ОГРН 1035205388789
                  <br />
                  Р/с 40702810001010004659
                  <br />
                  ПАО «НБД-Банк», г. Нижний Новгород
                </p>
              </div>
            </div>

            <div className={styles.formCard}>
              <div className={styles.formHeader}>
                <span className={styles.eyebrow}>ОБРАТНАЯ СВЯЗЬ</span>
                <h2>
                  Остались
                  <br />
                  <span>вопросы?</span>
                </h2>
                <p>
                  Оставьте свои контакты. Наш специалист свяжется
                  с вами и поможет разобраться.
                </p>
              </div>

              <form className={styles.form} onSubmit={handleSubmit}>
                <label className={styles.field}>
                  <span>Ваше имя</span>
                  <input
                    type="text"
                    name="name"
                    placeholder="Как к вам обращаться?"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label className={styles.field}>
                  <span>Номер телефона</span>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+7 (___) ___-__-__"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label className={styles.field}>
                  <span>E-mail</span>
                  <input
                    type="email"
                    name="email"
                    placeholder="example@mail.ru"
                    value={form.email}
                    onChange={handleChange}
                  />
                </label>

                <label className={styles.field}>
                  <span>Сообщение</span>
                  <textarea
                    name="message"
                    placeholder="Расскажите, чем мы можем помочь"
                    rows="4"
                    value={form.message}
                    onChange={handleChange}
                  />
                </label>

                <button type="submit" className={styles.submitButton}>
                  Отправить заявку
                  <span>↗</span>
                </button>

                <p className={styles.privacy}>
                  Нажимая на кнопку, вы соглашаетесь
                  с обработкой персональных данных.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.mapSection}>
        <div className={styles.mapHeading}>
          <div className={styles.container}>
            <span className={styles.eyebrow}>МЫ НА КАРТЕ</span>
            <h2>Приезжайте в гости</h2>
          </div>
        </div>

        <div className={styles.map}>
          <iframe
            title="БК-СТУДИЯ на карте"
            src="https://yandex.ru/map-widget/v1/?text=603057%2C%20Нижний%20Новгород%2C%20проспект%20Гагарина%2C%2050%2C%20корпус%2015&z=16"
            loading="lazy"
            allowFullScreen
          />
        </div>
      </section>
    </main>
  );
}

export default Contacts;