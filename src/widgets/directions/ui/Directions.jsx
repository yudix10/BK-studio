
import styles from './Directions.module.scss';

const directions = [
  {
    number: '01',
    title: 'ДОСААФ',
    description: 'Подготовка специалистов и обучение практическим навыкам.',
  },
  {
    number: '02',
    title: 'АГРОТЕХНОЛОГИЧЕСКИЕ КЛАССЫ',
    description: 'Современные решения для подготовки кадров в сфере сельского хозяйства.',
  },
  {
    number: '03',
    title: 'ШКОЛЫ',
    description: 'Оснащение образовательных учреждений учебными комплексами.',
  },
  {
    number: '04',
    title: 'ДЕМОНСТРАЦИОННЫЙ ЭКЗАМЕН',
    description: 'Оборудование для оценки профессиональных компетенций.',
  },
  {
    number: '05',
    title: 'ПРОФЕССИОНАЛИТЕТ',
    description: 'Практико-ориентированная подготовка востребованных специалистов.',
  },
  {
    number: '06',
    title: 'ПРОФЕССИОНАЛЫ',
    description: 'Решения для подготовки и оценки профессионального мастерства.',
  },
];

export default function Directions() {
  return (
    <section className={styles.directions}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>НАШИ ВОЗМОЖНОСТИ</span>
          <h2>НАПРАВЛЕНИЯ ПОДГОТОВКИ</h2>
          <p>
            Комплексные решения для обучения, развития и оценки
            профессиональных навыков.
          </p>
        </div>

        <div className={styles.grid}>
          {directions.map((direction) => (
            <article className={styles.card} key={direction.number}>
              <span className={styles.number}>{direction.number}</span>

              <div className={styles.cardContent}>
                <h3>{direction.title}</h3>
                <p>{direction.description}</p>
              </div>

              <span className={styles.arrow}>↗</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
