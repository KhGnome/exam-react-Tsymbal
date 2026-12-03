import styles from './Header.module.css'

function Header({ title = 'Кінотека Ghibli' }) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <span className={styles.logo}>{title}</span>
      </div>
    </header>
  )
}

export default Header