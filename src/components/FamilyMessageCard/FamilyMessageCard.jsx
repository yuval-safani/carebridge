import Button from '../Button/Button.jsx'
import Tag from '../Tag/Tag.jsx'
import styles from './FamilyMessageCard.module.css'

function FamilyMessageCard({ sender, text, details, isNew = false, onReply }) {
  return (
    <article className={styles.card}>
      <header className={styles.header}>
        {isNew && <span className={styles.dot} aria-hidden="true" />}
        <h2 className={styles.title}>Message from {sender}</h2>
        {isNew && <Tag label="New" tone="accent" />}
      </header>
      <p className={styles.text}>{text}</p>
      <div className={styles.footer}>
        <span className={styles.details}>{details}</span>
        <Button variant="secondary" onClick={onReply}>
          Reply
        </Button>
      </div>
    </article>
  )
}

export default FamilyMessageCard
