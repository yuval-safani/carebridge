import styles from './DateDivider.module.css'

function DateDivider({ label }) {
  return (
    <div className={styles.divider}>
      <span className={styles.label}>{label}</span>
    </div>
  )
}

export default DateDivider
