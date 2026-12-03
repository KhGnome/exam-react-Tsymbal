import styles from './Footer.module.css'

function Footer({author='Mykhailo Tsymbal'}){
  return (
    <footer className={styles.footer}>
      <p>
        © {new Date().getFullYear()} Кінотека Ghibli · {author}</p>
    </footer>
  )
}

export default Footer