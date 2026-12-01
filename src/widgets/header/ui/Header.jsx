import { useState } from 'react';
import { Link } from 'react-router-dom';
import HeaderTop from '../../../shared/ui/header/HeaderTop/HeaderTop';
import HeaderNav from '../../../shared/ui/header/HeaderNav/HeaderNav';
import styles from './Header.module.scss';

export default function Header() {
  const [catalogOpen, setCatalogOpen] = useState(false);
  return (
    <header className={styles.header}>
      <HeaderTop />
      <div className={styles.navigationWrap}>
        <div className={styles.navigationInner}>
          <button className={styles.catalogButton} onClick={() => setCatalogOpen(v => !v)} aria-expanded={catalogOpen}>
            <span className={styles.burger}><i /><i /><i /></span> Каталог
          </button>
          <HeaderNav />
          <Link className={styles.requestButton} to="/contacts">Оставить заявку <span>↗</span></Link>
        </div>
        {catalogOpen && <div className={styles.catalogDropdown}>
          {['Профессионалы', 'Профессионалитет', 'В наличии', 'Демонстрационный экзамен', 'Дополнительное оборудование', 'Агротехнологические классы', 'Школы', 'Медицинское дело', 'Автомобильное дело', 'Беспилотные авиационные системы'].map(item => <Link key={item} to="/catalog" onClick={() => setCatalogOpen(false)}>{item}<span>↗</span></Link>)}
        </div>}
      </div>
    </header>
  );
}
