import { Link } from 'react-router-dom';
import styles from './HeaderNav.module.scss';
const items = [['О компании','/about'],['Новости','/news'],['Отзывы','/reviews'],['Контакты','/contacts']];
export default function HeaderNav() { return <nav className={styles.nav} aria-label="Основная навигация">{items.map(([label,to]) => <Link key={to} to={to}>{label}</Link>)}</nav>; }
