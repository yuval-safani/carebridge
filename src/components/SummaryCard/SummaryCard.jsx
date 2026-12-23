import styles from './SummaryCard.module.css'

function SummaryCard({ title, text }) {
  return (
    <article className={styles.card}>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.text}>{text}</p>
    </article>
  )
}

export default SummaryCard
