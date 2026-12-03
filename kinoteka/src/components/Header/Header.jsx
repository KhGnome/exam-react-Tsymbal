import styles from './Header.module.css'

function Header({ title = 'Кінотека Ghibli' }){
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <NavLink to="/" className={styles.logo}>
          🎬 {title}
        </NavLink>
        <nav className={styles.nav}>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            Фільми
          </NavLink>
        </nav>
      </div>
    </header>
  )
}



export default Header