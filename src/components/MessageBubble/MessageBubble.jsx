import { useState } from 'react'
import Icon from '../Icon/Icon.jsx'
import styles from './MessageBubble.module.css'

const STATUS = {
  sent: { icon: 'done', label: 'נשלח' },
  read: { icon: 'done_all', label: 'נקרא' },
}

/**
 * isOwn:    true for the user's own messages (teal), false for received ones (white)
 * original: the English text before translation; shows the "show original" button
 * status:   'sent' | 'read' - for own messages
 */
function MessageBubble({ text, original, time, isOwn = false, status }) {
  const [isOriginalShown, setIsOriginalShown] = useState(false)
  const statusInfo = STATUS[status]

  return (
    <div className={`${styles.message} ${isOwn ? styles.own : styles.received}`}>
      <div className={styles.bubble}>
        {isOriginalShown ? (
          <p className={styles.text} lang="en" dir="ltr">
            {original}
          </p>
        ) : (
          <p className={styles.text} dir="auto">
            {text}
          </p>
        )}
        {original && (
          <div className={styles.translation}>
            <button
              type="button"
              className={styles.toggle}
              onClick={() => setIsOriginalShown(!isOriginalShown)}
            >
              <Icon name="translate" size="sm" />
              <span className={styles.toggleLabel}>
                {isOriginalShown ? 'הצג תרגום' : 'הצג מקור'}
              </span>
            </button>
          </div>
        )}
      </div>
      <div className={styles.meta}>
        <time>{time}</time>
        {statusInfo && (
          <span className={styles.status}>
            <Icon name={statusInfo.icon} size="sm" />
            <span>{statusInfo.label}</span>
          </span>
        )}
      </div>
    </div>
  )
}

export default MessageBubble
