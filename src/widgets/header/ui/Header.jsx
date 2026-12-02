import logo from '../../../assets/image/logo.svg';
import search from '../../../assets/image/find.svg';
import favorites from '../../../assets/image/favorites.svg';
import cart from '../../../assets/image/cart.svg';
import phone from '../../../assets/image/phone.png';
import support from '../../../assets/image/support.png';
import styles from './Header.module.scss';

const links = [
  ['Главная', '/'],
  ['Индивидуальный проект', '#individual'],
  ['О компании', '#about'],
  ['Вакансии', '#vacancies'],
  ['Отзывы', '#reviews'],
  ['Благодарности', '#thanks'],
  ['Новости', '#news'],
  ['Контакты', '#contacts'],
];

function SearchIcon() {
  return (
    <a href="/" className={styles.search}>
      <img src={search} alt="search" />
    </a>
  );
}

function HeartIcon() {
  return (
    <a href="/" className={styles.heart}>
      <img src={favorites} alt="heart" />
    </a>
  );
}
function CartIcon() {
  return (
    <a href="/" className={styles.cart}>
      <img src={cart} alt="heart" />
    </a>
  );
}

function PhoneIcon() {
  return (
    <a href="/" className={styles.phone}>
      <img src={phone} alt="phone" />
    </a>
  );
}

function SupportIcon() {
  return (
    <a href="/" className={styles.support}>
      <img src={support} alt="support" />
    </a>
  );
}

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="/" className={styles.logo}>
          <img src={logo} alt="БК-Студия" />
        </a>

        <nav className={styles.navigation}>
          {links.map(([title, href], index) => (
            <a
              href={href}
              key={title}
              className={index === 0 ? styles.active : ''}
            >
              {title}
            </a>
          ))}
        </nav>

        <div className={styles.contacts}>
          <a href="tel:88001002356">
            <PhoneIcon />
            <span>
              <b>Отдел продаж:</b> 8 (800) 100-23-56
            </span>
          </a>

          <a href="tel:88312746356">
            <SupportIcon />
            <span>
              <b>Служба поддержки:</b> 8 (831) 274-63-56
            </span>
          </a>
        </div>

        <div className={styles.actions}>
          <a href="#search" className={styles.action}>
            <SearchIcon />
            <small>Поиск</small>
          </a>

          <a href="#favorites" className={styles.action}>
            <HeartIcon />
            <small>Избранное</small>
          </a>

          <a href="#cart" className={styles.action}>
            <CartIcon />
            <small>корзина</small>

          {/* Счетчик */}
          {/* <circle cx="9" cy="20" r="1.5" fill="currentColor" />
          <circle cx="18" cy="20" r="1.5" fill="currentColor" />
          <span className={styles.cartCount}>1</span> */}

          </a>

          {/* <a href="#cart" className={styles.cartIcon}>
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M3 4h2l2.2 12h11.5l2-9H6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="9" cy="20" r="1.5" fill="currentColor" />
              <circle cx="18" cy="20" r="1.5" fill="currentColor" />
            </svg>
            <span className={styles.cartCount}>1</span>
          </a> */}


          <a href="#catalog" className={styles.catalogButton}>
            Каталог оборудования
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
