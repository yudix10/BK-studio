
import styles from './Stats.module.scss';

const statistics = [
  {
    caption: 'На рынке с',
    number: '2000',
    description: 'года',
  },
  {
    caption: '',
    number: '63',
    description: 'учебных кабинета',
  },
  {
    caption: 'Более',
    number: '2000',
    description: 'реализованных проектов',
  },
  {
    caption: 'Свыше',
    number: '4000',
    description: 'единиц оборудования',
  },
];

export default function Stats() {
  return (
    <section className={styles.stats}>
      <div className={styles.container}>
        {statistics.map((item, index) => (
          <div className={styles.card} key={index}>
            {item.caption && (
              <span className={styles.caption}>
                {item.caption}
              </span>
            )}

            <span className={styles.number}>
              {item.number}
            </span>

            <span className={styles.description}>
              {item.description}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
