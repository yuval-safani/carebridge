import Icon from '../Icon/Icon.jsx'
import styles from './Tag.module.css'

// tone: 'neutral' | 'success' | 'accent'
function Tag({ icon, label, tone = 'neutral' }) {
  return (
    <span className={`${styles.tag} ${styles[tone]}`}>
      {icon && <Icon name={icon} size="sm" className={styles.icon} />}
      <span>{label}</span>
    </span>
  )
}

export default Tag
