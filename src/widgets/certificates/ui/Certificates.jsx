import styles from './Certificates.module.scss';
import mincifry from '../../../assets/image/min-digital.svg';
import minpromtorg from '../../../assets/image/min-rf.svg';

const certificates = [
  {
    image: mincifry,
    alt: 'Минцифры России',
    text: 'Программное обеспечение входит в единый реестр отечественного ПО Минцифры РФ',
  },
  {
    image: minpromtorg,
    alt: 'Минпромторг России',
    text: 'Продукция компании внесена в реестр Министерства промышленности и торговли РФ',
  },
];

export default function Certificates() {
  return (
    <section className={styles.certificates}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {certificates.map((item) => (
            <article className={styles.card} key={item.alt}>
              <img src={item.image} alt={item.alt} />
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
