import styles from './page.module.css'

export default function Home() {
  return (
    <main className={styles.main}>
      <h2>Projects have better outcomes when they{"'"}re <b>ipsen.run</b></h2>
      <p className={styles.contact}><a href="mailto:ben@ipsen.run">ben@ipsen.run</a></p>
    </main>
  )
}
