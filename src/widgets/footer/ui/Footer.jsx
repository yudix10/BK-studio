import { Link } from 'react-router-dom';
import styles from './Footer.module.scss';
const links = [['О компании','/about'],['Каталог оборудования','/catalog'],['Новости','/news'],['Отзывы','/reviews'],['Контакты','/contacts']];
export default function Footer() { return <footer className={styles.footer}><div className={styles.inner}>
  <div className={styles.about}><div className={styles.logo}><span>БК</span> СТУДИЯ</div><p>Комплексные решения для оснащения образовательных учреждений современным оборудованием.</p><small>© {new Date().getFullYear()} БК-Студия. Все права защищены.</small></div>
  <div className={styles.column}><h3>Разделы</h3>{links.map(([label,to]) => <Link key={to} to={to}>{label}</Link>)}</div>
  <div className={styles.column}><h3>Связаться с нами</h3><a href="tel:88001002369">8 (800) 100-23-69 <small>Отдел продаж</small></a><a href="tel:88312746369">8 (831) 274-63-69 <small>Поддержка</small></a><a href="mailto:info@bk-s.pro">info@bk-s.pro</a></div>
  <div className={styles.column}><h3>Наш адрес</h3><p>603057, Нижний Новгород,<br/>пр. Гагарина, д. 50, корп. 15,<br/>офис 205</p><p><strong>Пн–Пт:</strong> 08:00–17:00</p></div>
</div><div className={styles.bottom}><div>Информация на сайте носит ознакомительный характер.</div><a href="https://bk-s.pro/" target="_blank" rel="noreferrer">bk-s.pro ↗</a></div></footer>; }
