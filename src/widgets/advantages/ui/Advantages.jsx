import styles from './Advantages.module.scss';
import arrow from '../../../assets/image/arrow.svg';
import verification from '../../../assets/image/verification.svg';

const advantages = [
  {
    number: '1',
    text: <>Отечественный<br />производитель</>,
  },
  {
    number: '2',
    text: <>Поставка в<br />любую точку РФ</>,
  },
  {
    number: '3',
    text: <>Научный подход<br />к разработкам</>,
  },
  {
    number: '4',
    text: <>Полный<br />производственный<br />процесс</>,
  },
  {
    number: '5',
    text: <>Все по ФГОС</>,
  },
];

export default function Advantages() {
  return (
    <section className={styles.advantages}>
      <div className={styles.container}>
        <div className={styles.promo}>
          <div className={styles.shield}>
            <span>
                <img src={verification} alt="" />
            </span>
          </div>

          <div className={styles.promoText}>
            <p>Современное учебное оборудование:</p>
            <p>
              <strong>готовые решения</strong> и разработка под заказ.
            </p>
          </div>

          <a href="#about" className={styles.promoLink}>
            Узнать больше <span>
                <img src={arrow} alt="" />
            </span>
          </a>
        </div>

        <div className={styles.heading}>
          <h2>Наши преимущества</h2>

          <div className={styles.headingLine} />

          <a href="#about" className={styles.aboutLink}>
            О компании <span>
                <img src={arrow} alt="" />
            </span>
          </a>
        </div>

        <div className={styles.list}>
          {advantages.map((item) => (
            <article className={styles.item} key={item.number}>
              <span className={styles.number}>{item.number}</span>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
