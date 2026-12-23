import Icon from '../Icon/Icon.jsx'
import Tag from '../Tag/Tag.jsx'
import styles from './ParentCard.module.css'

function ParentCard({ title, caregiver, status }) {
  return (
    <article className={styles.card}>
      <span className={styles.badge}>
        <Icon name="elderly" />
      </span>
      <div className={styles.text}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.caregiver}>{caregiver}</p>
      </div>
      <Tag icon="check_circle" label={status} tone="success" />
    </article>
  )
}

export default ParentCard
