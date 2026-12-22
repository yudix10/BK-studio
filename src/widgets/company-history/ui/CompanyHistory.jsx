import { useState } from "react";
import styles from './CompanyHistory.module.scss';
import aboutBuilding from "../../../assets/image/bk-s-building.png";

const milestones = [
  {
    year: "2000",
    description: "Основание компании",
  },
  {
    year: "2005",
    description: "Запуск собственного производства",
  },
  {
    year: "Сегодня",
    description: "Разработка и производство учебного оборудования",
  },
];

export default function About() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className={styles.about} id="about">
      <div className={styles.inner}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>О БК-СТУДИЯ</span>

          <h3 className={styles.title}>О компании</h3>

          <p className={styles.description}>
            <strong>БК-СТУДИЯ</strong> — российский разработчик и производитель учебного
            оборудования для подготовки специалистов будущего.
          </p>

          <div className={styles.timeline}>
            {milestones.map((item) => (
              <div className={styles.milestone} key={item.year}>
                <span className={styles.dot} aria-hidden="true" />
                <div>
                  <h3 className={styles.year}>{item.year}</h3>
                  <p className={styles.milestoneText}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Доп.инфа */}
          {isExpanded && (
            <div className={styles.expandedContent}>
              <h3>Комплексные решения для обучения</h3>

              <p>
                В каталоге компании представлено более 3000 наименований продукции:
              </p>

              <ul>
                <li>Учебные стенды, макеты и действующие модели.</li>
                <li>Интерактивные и специализированные тренажёры.</li>
                <li>Программное обеспечение, виртуальная и дополненная реальность.</li>
              </ul>

              <p>
                Оборудование «БК-СТУДИЯ» используется в образовательных
                учреждениях, промышленных организациях, музеях и учебных
                центрах различных отраслей.
              </p>

              <h3>Опыт и сотрудничество</h3>

              <p>
                Среди заказчиков компании — Министерство просвещения РФ,
                МЧС России, ОАО «РЖД», ОАО «ЛУКОЙЛ», ЕВРАЗ,
                «Газпром переработка» и другие крупные организации.
              </p>

              <h3>Полный цикл сопровождения</h3>

              <p>
                Компания помогает подобрать оборудование, разработать
                индивидуальные решения, организовать доставку, выполнить
                монтаж и пусконаладку, провести инструктаж и обеспечить
                гарантийное обслуживание.
              </p>

              <p className={styles.conclusion}>
                <strong>«БК-СТУДИЯ»</strong> — превращаем знания в практические навыки
                и помогаем готовить специалистов будущего.
              </p>
            </div>
          )}

          <button
            className={styles.button}
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
          >
            {isExpanded ? "Свернуть" : "Узнать больше"}

            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className={`${styles.arrow} ${
                isExpanded ? styles.arrowRotated : ""
              }`}
            >
              <path d="M4.5 12h14M12.5 5.5 19 12l-6.5 6.5" />
            </svg>
          </button>
        </div>

        <div className={styles.visual}>
          <img
            className={styles.image}
            src={aboutBuilding}
            alt="Здание компании БК-СТУДИЯ"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
