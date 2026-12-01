import { Link } from 'react-router-dom';
import styles from './HeaderTop.module.scss';
export default function HeaderTop() {
  return <div className={styles.top}><div className={styles.inner}>
    <Link to="/" className={styles.brand} aria-label="БК-Студия — главная"><span className={styles.mark}>БК</span><span className={styles.brandText}>СТУДИЯ<small>ОБРАЗОВАТЕЛЬНЫЕ РЕШЕНИЯ</small></span></Link>
    <div className={styles.contacts}><a href="tel:88001002369"><small>Отдел продаж</small>8 (800) 100-23-69</a><a href="tel:88312746369"><small>Техническая поддержка</small>8 (831) 274-63-69</a><a className={styles.email} href="mailto:info@bk-s.pro">info@bk-s.pro</a></div>
    <button className={styles.search} aria-label="Поиск">⌕</button>
  </div></div>;
}
