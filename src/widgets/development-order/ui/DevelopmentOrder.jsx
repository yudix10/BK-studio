import { useState } from 'react';
import styles from './DevelopmentOrder.module.scss';
import backgroundImage from '../../../assets/image/deploment-order.jpg';
import ArDown from '../../../assets/image/arrow-down.svg';

const countries = [
  { name: 'Россия', flag: 'ru', code: '+7' },
  { name: 'Эстония', flag: 'ee', code: '+372' },
  { name: 'Беларусь', flag: 'by', code: '+375' },
  { name: 'Казахстан', flag: 'kz', code: '+7' },
  { name: 'Украина', flag: 'ua', code: '+380' },
  { name: 'Армения', flag: 'am', code: '+374' },
  { name: 'Германия', flag: 'de', code: '+49' },
  { name: 'США', flag: 'us', code: '+1' },
  { name: 'Великобритания', flag: 'gb', code: '+44' },
  { name: 'Франция', flag: 'fr', code: '+33' },
  { name: 'Италия', flag: 'it', code: '+39' },
  { name: 'Польша', flag: 'pl', code: '+48' },
  { name: 'Китай', flag: 'cn', code: '+86' },
  { name: 'Турция', flag: 'tr', code: '+90' },
];

export default function DevelopmentOrder() {
  const [country, setCountry] = useState(countries[0]);
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isCountryOpen, setIsCountryOpen] = useState(false);

  const handlePhoneChange = (event) => {
    const digits = event.target.value.replace(/\D/g, '').slice(0, 15);
    setPhone(digits);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <section
      className={styles.consultation}
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className={styles.container}>
        <div className={styles.info}>
          <h2 className={styles.title}>
            Заказать разработку
            <br />
            по индивидуальному заказу
          </h2>

          <p className={styles.subtitle}>
            Мы ответим Вам в течение 1 минуты
          </p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.personalInputs}>
            <input
              className={styles.textInput}
              type="text"
              placeholder="Имя"
              value={name}
              onChange={(event) => setName(event.target.value)}
              aria-label="Ваше имя"
              required
            />
          </div>
          <div className={styles.personalInputs}>
            <input
              className={styles.textInput}
              type="email"
              placeholder="Email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-label="Ваш Email"
              required
            />
          </div>

          <div className={styles.phoneInput}>
            <div className={styles.countryPicker}>
              <button
                type="button"
                className={styles.countryButton}
                onClick={() => setIsCountryOpen((prev) => !prev)}
                aria-label="Выбрать страну"
                aria-expanded={isCountryOpen}
              >
                <span className={`fi fi-${country.flag}`} />
                <img
                  src={ArDown}
                  alt=""
                  className={styles.countryArrow}
                />
              </button>

              {isCountryOpen && (
                <div className={styles.countryList}>
                  {countries.map((item) => (
                    <button
                      type="button"
                      className={styles.countryOption}
                      key={item.name}
                      onClick={() => {
                        setCountry(item);
                        setPhone('');
                        setIsCountryOpen(false);
                      }}
                    >
                      <span className={`fi fi-${item.flag}`} />
                      <span>{item.name}</span>
                      <span className={styles.optionCode}>
                        {item.code}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <span className={styles.countryCode}>
              {country.code}
            </span>

            <input
              type="tel"
              inputMode="numeric"
              maxLength={15}
              value={phone}
              onChange={handlePhoneChange}
              placeholder="(000) 000-00-00"
              aria-label="Номер телефона"
              required
            />
          </div>

          <button type="submit" className={styles.submitButton}>
            ОТПРАВИТЬ
          </button>
        </form>
      </div>
    </section>
  );
}
